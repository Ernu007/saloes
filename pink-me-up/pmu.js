/* Pink Me Up v2 motion engine (2026-12-12).
   Single owner of every animated element. Native scroll only, no Lenis,
   no GSAP pin: pinned scenes use position:sticky inside a JS-sized driver.
   Reduced motion or missing GSAP: the page stays fully readable (no .is-live). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = 'https://wa.me/258856201545?text=';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- always-on behaviour (no GSAP needed) ---------- */
  $$('[data-wa]').forEach(a => { a.href = WA + encodeURIComponent(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  const form = $('#book-form');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const o = form.querySelector('[name=o]:checked').value, q = form.querySelector('[name=q]:checked').value;
    window.open(WA + encodeURIComponent(`Olá Pink Me Up! Gostava de ${o}, ${q}. Podem confirmar disponibilidade e valor?`), '_blank', 'noopener');
  });

  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  function openLB(src, alt, cap) {
    if (!lb || !lb.showModal) return;
    lbImg.src = src; lbImg.alt = alt || ''; lbCap.textContent = cap || '';
    lb.showModal();
  }
  if (lb) {
    $('.lb-close', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }

  /* accordion */
  const accs = $$('.acc'), accCount = $('.acc-count b'), accCap = $('.acc-cap');
  function openAcc(i) {
    accs.forEach((a, k) => { a.classList.toggle('is-open', k === i); a.setAttribute('aria-expanded', String(k === i)); });
    if (accCount) accCount.textContent = String(i + 1).padStart(2, '0');
    if (accCap) accCap.textContent = accs[i].dataset.cap;
  }
  accs.forEach((a, i) => {
    a.setAttribute('aria-expanded', String(a.classList.contains('is-open')));
    if (fine) a.addEventListener('mouseenter', () => openAcc(i));
    a.addEventListener('focus', () => openAcc(i));
    a.addEventListener('click', () => {
      if (a.classList.contains('is-open') && (fine || a.dataset.tapped)) openLB(a.dataset.full, $('img', a).alt, a.dataset.cap);
      accs.forEach(x => delete x.dataset.tapped); a.dataset.tapped = '1'; openAcc(i);
    });
  });

  /* film */
  const film = $('.film'), video = film && $('video', film);
  if (video) {
    $('.film-play', film).addEventListener('click', () => { video.play(); film.classList.add('is-playing'); });
    video.addEventListener('click', () => { if (video.paused) { video.play(); film.classList.add('is-playing'); } else { video.pause(); film.classList.remove('is-playing'); } });
  }

  /* arc cards open lightbox */
  $$('.arc-card').forEach(c => c.addEventListener('click', () => { const im = $('img', c); openLB(im.src, im.alt, c.dataset.cap); }));

  /* header */
  const top = $('.top');
  const onScroll = () => top && top.classList.toggle('is-solid', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* hero slides data */
  const SHADES = [
    { word: 'ROSA', shade: '#ff3f7a', bg1: '#ff86ab', bg2: '#b3103f', fg: '#fffafb', dark: 0, l1: 'A tua pausa.', l2: 'Em rosa.', photo: 'assets/pink-11.webp', alt: 'Mão com unhas rosa entre flores de cerejeira, fotografia publicada pela Pink Me Up' },
    { word: 'NUDE', shade: '#d99a83', bg1: '#f9e1d6', bg2: '#c98a72', fg: '#2a0d1a', dark: 1, l1: 'Nude que', l2: 'se nota.', photo: 'assets/pink-0.webp', alt: 'Manicure nude e branca, fotografia da Pink Me Up' },
    { word: 'BRANCO', shade: '#f6f0ed', bg1: '#fff7f9', bg2: '#dcaabd', fg: '#2a0d1a', dark: 1, l1: 'Branco,', l2: 'cerejeira.', photo: 'assets/pink-14.webp', alt: 'Manicure branca squoval com flores de cerejeira, fotografia da Pink Me Up' },
    { word: 'PRETO', shade: '#1c0c13', bg1: '#62294a', bg2: '#12060c', fg: '#fffafb', dark: 0, l1: 'Preto com', l2: 'presença.', photo: 'assets/pink-2.webp', alt: 'Manicure preta brilhante, fotografia da Pink Me Up' },
  ];
  const hero = $('.hero'), thumbs = $$('.thumbs button'), lines = $$('.ht-line'), wordEl = $('.hero-word span'),
        photo = $('.hero-photo img'), countEl = $('.hero-count b'), pauseBtn = $('.hero-pause');

  /* split helpers */
  function charsHTML(text) {
    return text.split(' ').map(w => `<span class="mask"><span class="wd">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span></span>`).join(' ');
  }
  function splitEl(el) { // keeps inline children such as <em>
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const m = document.createElement('span'); m.className = 'mask';
            m.innerHTML = `<span class="wd">${[...p].map(c => `<span class="ch">${c}</span>`).join('')}</span>`;
            frag.appendChild(m);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.mask', el).forEach(m => m.setAttribute('aria-hidden', 'true'));
    return $$('.ch', el);
  }
  function setHeroText(i) {
    lines[0].innerHTML = charsHTML(SHADES[i].l1);
    lines[1].innerHTML = charsHTML(SHADES[i].l2);
    $('.hero-title').setAttribute('aria-label', SHADES[i].l1 + ' ' + SHADES[i].l2);
    $$('.hero-title .mask').forEach(m => m.setAttribute('aria-hidden', 'true'));
  }

  /* simple slide switch without GSAP (reduced motion / fallback) */
  let cur = 0;
  function applyStatic(i) {
    const s = SHADES[i]; cur = i;
    hero.style.setProperty('--shade', s.shade); hero.style.setProperty('--bg1', s.bg1);
    hero.style.setProperty('--bg2', s.bg2); hero.style.setProperty('--hero-fg', s.fg);
    hero.dataset.dark = s.dark; hero.dataset.tone = s.word.toLowerCase(); wordEl.textContent = s.word; photo.src = s.photo; photo.alt = s.alt;
    setHeroText(i);
    thumbs.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    if (countEl) countEl.textContent = String(i + 1).padStart(2, '0');
  }

  const G = window.gsap, ST = window.ScrollTrigger;
  if (!G || !ST || reduce) {
    setHeroText(0);
    thumbs.forEach((b, i) => b.addEventListener('click', () => applyStatic(i)));
    if (pauseBtn) pauseBtn.hidden = true;
    $$('[data-split]').forEach(splitEl);
    return;
  }

  /* ================= GSAP from here ================= */
  G.registerPlugin(ST);
  document.documentElement.classList.add('travel');

  /* particles */
  const pBox = $('.particles');
  const P = [[8,18,14,'drop'],[18,72,10,'gem'],[30,30,8,'gem'],[46,12,16,'drop'],[58,80,12,'drop'],[66,22,9,'gem'],[78,64,18,'drop'],[88,30,10,'gem'],[92,84,8,'gem'],[38,88,12,'drop'],[72,44,7,'gem'],[52,58,6,'gem']];
  P.forEach(([x, y, s, t]) => {
    const d = document.createElement('i'); d.className = 'pt pt-' + t;
    d.style.cssText = `--x:${x}%;--y:${y}%;--s:${s}px`; pBox.appendChild(d);
    G.to(d, { y: G.utils.random(-40, 40), x: G.utils.random(-30, 30), rotation: t === 'gem' ? 225 : '+=30', duration: G.utils.random(3, 6), ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });

  /* hero slider */
  const D = 3.6;
  let ring, paused = false, inView = true, busy = false;
  function startRing() {
    ring && ring.kill();
    const b = thumbs[cur];
    ring = G.fromTo(b, { '--ring': 188.5 }, { '--ring': 0, duration: D, ease: 'none', paused: paused || !inView, onComplete: () => go((cur + 1) % SHADES.length) });
  }
  function go(i) {
    if (busy || i === cur) { if (i === cur) startRing(); return; }
    busy = true;
    const s = SHADES[i], old = $$('.hero-title .ch');
    thumbs[i].style.setProperty('--ring', 188.5);
    thumbs.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    if (countEl) countEl.textContent = String(i + 1).padStart(2, '0');
    const tl = G.timeline({ onComplete: () => { busy = false; startRing(); } });
    tl.to(old, { yPercent: -115, rotation: -6, duration: .32, stagger: .012, ease: 'power2.in' }, 0)
      .to(wordEl, { xPercent: -14, opacity: 0, duration: .35, ease: 'power2.in' }, 0)
      .to(photo, { opacity: 0, scale: 1.1, duration: .3 }, 0)
      .to('.bottle-drop', { y: -26, rotation: -10, duration: .3, ease: 'power2.out' }, 0)
      .to(hero, { '--shade': s.shade, '--bg1': s.bg1, '--bg2': s.bg2, '--hero-fg': s.fg, duration: .7, ease: 'power2.inOut' }, .1)
      .add(() => {
        cur = i; hero.dataset.dark = s.dark; hero.dataset.tone = s.word.toLowerCase(); wordEl.textContent = s.word; photo.src = s.photo; photo.alt = s.alt; setHeroText(i);
        G.fromTo($$('.hero-title .ch'), { yPercent: 115, rotation: 8 }, { yPercent: 0, rotation: 0, duration: .7, stagger: .022, ease: 'back.out(1.7)' });
        G.fromTo(wordEl, { xPercent: 14, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .8, ease: 'power3.out' });
        G.to(photo, { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' });
      }, .34)
      .to('.bottle-drop', { y: 0, rotation: 0, duration: .9, ease: 'elastic.out(1,.45)' }, .38);
  }
  thumbs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  pauseBtn.addEventListener('click', () => {
    paused = !paused; pauseBtn.setAttribute('aria-pressed', String(paused));
    $('.sr', pauseBtn).textContent = paused ? 'Retomar troca automática de cores' : 'Pausar troca automática de cores';
    if (ring) paused ? ring.pause() : (inView && ring.resume());
  });
  ST.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: self => { inView = self.isActive; if (ring) (inView && !paused) ? ring.resume() : ring.pause(); } });

  /* preloader then intro */
  setHeroText(0);
  const pre = $('.preloader'), preNum = $('.pre-count span');
  const intro = G.timeline({ paused: true });
  intro.from('.hero-title .ch', { yPercent: -130, rotation: -10, opacity: 0, duration: .9, stagger: .035, ease: 'back.out(1.6)' }, 0)
    .from('.bottle-drop', { y: () => -innerHeight, rotation: -40, duration: 1.3, ease: 'bounce.out' }, 0)
    .from('.hero-word span', { xPercent: 30, opacity: 0, duration: 1.4, ease: 'power3.out' }, .1)
    .from('.hero-photo', { scale: .4, rotation: -20, opacity: 0, duration: 1, ease: 'back.out(1.5)' }, .5)
    .from('.hero .eyebrow, .hero-sub, .hero-actions', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }, .4)
    .from('.thumbs button, .hero-pause, .hero-count', { y: 20, opacity: 0, duration: .6, stagger: .06 }, .7)
    .from('.pt', { scale: 0, duration: .8, stagger: .04, ease: 'back.out(3)' }, .6)
    .add(startRing);
  if (pre) {
    pre.style.animation = 'none';
    const c = { v: 0 };
    G.timeline()
      .to(c, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { preNum.textContent = Math.round(c.v); } }, 0)
      .fromTo('.pre-fill', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power2.inOut' }, 0)
      .to('.pre-bottle', { y: -12, rotation: 8, duration: .3, ease: 'power2.out' }, 1.4)
      .to(pre, { clipPath: 'circle(0% at 50% 50%)', duration: .9, ease: 'power4.inOut' }, 1.6)
      .add(() => intro.play(), 1.85)
      .add(() => { pre.style.display = 'none'; }, 2.5);
    G.set(pre, { clipPath: 'circle(150% at 50% 50%)' });
    // safety: never trap the visitor behind the curtain (throttled or background tab)
    setTimeout(() => { if (pre.style.display !== 'none') { pre.style.display = 'none'; intro.play(); } }, 4200);
  } else intro.play();

  /* travelling bottle: hero -> manifesto slot */
  const home = $('.bottle-home'), slot = $('.mf-slot');
  const box = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2, w: r.width }; };
  G.to('#travel-bottle', {
    x: () => box(slot).x - box(home).x,
    y: () => box(slot).y - box(home).y,
    scale: () => box(slot).w / box(home).w,
    rotation: 374, ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', endTrigger: slot, end: 'center 55%', scrub: 1, invalidateOnRefresh: true }
  });

  /* tapes marquee, speed follows scroll velocity */
  let vel = 0;
  ST.create({ onUpdate: s => { vel = s.getVelocity(); } });
  $$('.tape-track').forEach((t, k) => {
    t.innerHTML += t.innerHTML; [...t.children].slice(t.children.length / 2).forEach(n => n.setAttribute('aria-hidden', 'true'));
    let x = 0, on = false; const dir = k ? 1 : -1;
    ST.create({ trigger: '.tapes', start: 'top bottom', end: 'bottom top', onToggle: s => { on = s.isActive; } });
    G.ticker.add(() => {
      if (!on) return;
      const half = t.scrollWidth / 2;
      x += dir * (0.6 + Math.min(Math.abs(vel) / 260, 9));
      if (x <= -half) x += half; if (x > 0) x -= half;
      t.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
  G.ticker.add(() => { vel *= .92; });

  /* manifesto words blur to sharp */
  const mf = $('[data-words]');
  if (mf) {
    mf.setAttribute('aria-label', mf.textContent);
    mf.innerHTML = mf.textContent.split(' ').map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
    G.fromTo($$('.w', mf), { opacity: .12, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .1, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 85%', end: 'bottom 50%', scrub: true } });
  }

  /* section titles: per-letter drop */
  $$('[data-split]:not(.ht-line)').forEach(el => {
    const ch = splitEl(el);
    G.from(ch, { yPercent: -120, rotation: -8, opacity: 0, duration: .8, stagger: .02, ease: 'back.out(1.6)', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });

  /* counters */
  $$('[data-count]').forEach(el => {
    const v = parseFloat(el.dataset.count), f = el.dataset.format, o = { v: 0 };
    const fmt = n => f === 'time' ? `${String(Math.floor(n)).padStart(2, '0')}:${String(Math.round((n % 1) * 60)).padStart(2, '0')}` : n.toFixed(1).replace('.', ',');
    el.textContent = fmt(0);
    G.to(o, { v, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(f === 'time' ? Math.round(o.v * 2) / 2 : o.v); }, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* staggered reveals (clearProps keeps CSS hover transforms working) */
  const rise = (sel, opts = {}) => ST.batch(sel, { start: 'top 88%', once: true, onEnter: els => G.fromTo(els, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity', ...opts }) });
  G.set('.card, .quote, .score, .book-form, .acc-foot, .sec-sub, .mf-facts li', { opacity: 0 });
  rise('.card'); rise('.quote'); rise('.score'); rise('.book-form'); rise('.acc-foot'); rise('.sec-sub'); rise('.mf-facts li');
  G.from('.acc', { clipPath: 'inset(100% 0 0 0 round 28px)', duration: 1.2, stagger: .08, ease: 'power4.out', scrollTrigger: { trigger: '.accordion', start: 'top 80%', once: true } });

  /* stacked panels: the panel being covered steps back */
  [['.nails', '.mf-copy, .mf-facts'], ['.services', '.nails .panel-inner'], ['.book', '.reviews .panel-inner']].forEach(([cover, under]) => {
    G.to(under, { scale: .93, opacity: .35, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: cover, start: 'top bottom', end: 'top 20%', scrub: true } });
  });

  /* sticky driver helper */
  function driver(section, driverSel, stageSel, steps, onProgress, snap) {
    const sec = $(section), drv = $(driverSel, sec), stage = $(stageSel, sec);
    if (!sec || !drv || !stage) return null;
    sec.classList.add('is-live');
    const size = () => { drv.style.height = (stage.offsetHeight + steps * Math.max(420, innerHeight * .8)) + 'px'; };
    size(); addEventListener('resize', size);
    ST.addEventListener('refreshInit', size);
    return ST.create({ trigger: drv, start: 'top top', end: 'bottom bottom', onUpdate: s => onProgress(s.progress), snap: snap ? { snapTo: 1 / steps, duration: { min: .2, max: .5 }, ease: 'power2.out', delay: .08 } : false });
  }

  /* story */
  const imgs = $$('.sm-img'), stepsEls = $$('.step'), smCount = $('.sm-count b'), bar = $('.story-bar i');
  let sIdx = 0;
  const storyST = driver('.story', '.story-driver', '.story-stage', stepsEls.length - 1, p => {
    const i = Math.min(stepsEls.length - 1, Math.round(p * (stepsEls.length - 1)));
    bar.style.transform = `scaleX(${p})`;
    if (i === sIdx) return; sIdx = i;
    imgs.forEach((im, k) => im.classList.toggle('is-on', k <= i));
    stepsEls.forEach((s, k) => s.classList.toggle('is-on', k === i));
    smCount.textContent = String(i + 1).padStart(2, '0');
  }, true);

  /* outside -> inside mask */
  const rvSec = $('.reveal');
  driver('.reveal', '.reveal-driver', '.reveal-stage', 2, p => {
    rvSec.style.setProperty('--rv', (G.utils.clamp(0, 1, p / .75) * 80).toFixed(2) + '%');
    $('.rv-a', rvSec).style.opacity = 1 - G.utils.clamp(0, 1, (p - .25) / .25);
    rvSec.style.setProperty('--rvb', G.utils.clamp(0, 1, (p - .55) / .3));
  });

  /* film frame grows in */
  G.fromTo('.film-frame', { scale: .78, borderRadius: 120 }, { scale: 1, borderRadius: 40, ease: 'none', scrollTrigger: { trigger: '.film-frame', start: 'top bottom', end: 'center center', scrub: true } });

  /* arc gallery */
  const ring3 = $('.arc-ring'), cards3 = $$('.arc-card'), N = cards3.length, step = 360 / N, arcCount = $('.arc-count b'), arcCap = $('.arc-cap');
  function placeArc() {
    const w = cards3[0].offsetWidth; // layout width, never the transformed box
    const tz = Math.round((w / 2) / Math.tan(Math.PI / N) * 1.12);
    cards3.forEach((c, i) => { c.style.setProperty('--ry', (i * step) + 'deg'); c.style.setProperty('--tz', tz + 'px'); });
  }
  let aIdx = 0;
  const arcST = driver('.arc', '.arc-driver', '.arc-stage', N - 1, p => {
    ring3.style.setProperty('--rot', (-p * (N - 1) * step).toFixed(2) + 'deg');
    const i = Math.round(p * (N - 1));
    cards3.forEach((c, k) => { const d = Math.abs(k - p * (N - 1)); c.style.filter = `brightness(${Math.max(.45, 1 - d * .28)})`; });
    if (i !== aIdx) { aIdx = i; arcCount.textContent = String(i + 1).padStart(2, '0'); arcCap.textContent = cards3[i].dataset.cap; }
  }, true);
  placeArc(); addEventListener('resize', placeArc);
  cards3.forEach((c, i) => c.addEventListener('focus', () => { if (arcST) scrollTo({ top: arcST.start + (arcST.end - arcST.start) * i / (N - 1), behavior: 'instant' }); }));

  /* footer wordmark rises letter-block by letter-block */
  G.from('.wordmark span', { yPercent: 105, ease: 'none', stagger: .15, scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  G.to('.book-badge > svg:first-child', { rotation: 360, duration: 18, repeat: -1, ease: 'none' });

  /* magnetic pills */
  if (fine) $$('.pill').forEach(p => {
    const xT = G.quickTo(p, 'x', { duration: .5, ease: 'power3' }), yT = G.quickTo(p, 'y', { duration: .5, ease: 'power3' });
    p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * .22); yT((e.clientY - r.top - r.height / 2) * .35); });
    p.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });

  /* card tilt with light follow */
  if (fine) $$('.card').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); });
  });

  /* circular page wipe to legal pages */
  const wipe = $('.wipe');
  $$('a.go').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    wipe.style.setProperty('--wx', e.clientX + 'px'); wipe.style.setProperty('--wy', e.clientY + 'px');
    G.fromTo(wipe, { clipPath: `circle(0% at ${e.clientX}px ${e.clientY}px)` }, { clipPath: `circle(150% at ${e.clientX}px ${e.clientY}px)`, duration: .7, ease: 'power3.in', onComplete: () => { location.href = a.href; } });
  }));
  addEventListener('pageshow', e => { if (e.persisted) G.set(wipe, { clipPath: 'circle(0% at 50% 50%)' }); });

  addEventListener('load', () => ST.refresh());
})();
