/* Ezer Estética v2 motion engine (2026-12-12).
   Single owner of every animated element. Native scroll, no Lenis, no GSAP pin:
   pinned scenes use position:sticky inside a JS-sized driver.
   Reduced motion or missing GSAP: no .is-live, everything readable in flow. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* lightbox (works without GSAP) */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  function openLB(src, alt, cap) { if (!lb || !lb.showModal) return; lbImg.src = src; lbImg.alt = alt || ''; lbCap.textContent = cap || ''; lb.showModal(); }
  if (lb) { $('.lb-close', lb).addEventListener('click', () => lb.close()); lb.addEventListener('click', e => { if (e.target === lb) lb.close(); }); }
  $$('.dcard').forEach(c => c.addEventListener('click', () => { const im = $('img', c); openLB(im.src, im.alt, c.dataset.cap); }));

  const TONES = [
    { bg: '#eceae5', fg: '#171615', acc: '#b3132f', word: 'MÃOS', l1: 'Mãos que', l2: 'descansam.', img: 'assets/1.webp', alt: 'Cadeiras de pedicure em cinzento com almofadas douradas, no espaço Ezer', tag: '01 · Mãos & pés', dark: 0 },
    { bg: '#171615', fg: '#eceae5', acc: '#ff6b84', word: 'CABELO', l1: 'Cabelo com', l2: 'tempo.', img: 'assets/2.webp', alt: 'Espaço de cabelo da Ezer com cadeiras pretas e espelhos', tag: '02 · Cabelo', dark: 1 },
    { bg: '#8f0f26', fg: '#f3efe8', acc: '#c6a15b', word: 'ROSTO', l1: 'Rosto, com', l2: 'atenção.', img: 'assets/5.webp', alt: 'Tratamento facial publicado no perfil da Ezer', tag: '03 · Rosto & corpo', dark: 1 },
  ];
  const hero = $('.hero'), tabs = $$('.tabs button'), lines = $$('.ht-line'), wordEl = $('.hero-word span'),
        frame = $('.arch-frame'), tagEl = $('.arch-tag'), pauseBtn = $('.hero-pause'), top = $('.top');

  const charsHTML = t => t.split(' ').map(w => `<span class="mask" aria-hidden="true"><span class="wd">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span></span>`).join(' ');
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
  function setText(i) {
    lines[0].innerHTML = charsHTML(TONES[i].l1); lines[1].innerHTML = charsHTML(TONES[i].l2);
    $('.hero-title').setAttribute('aria-label', TONES[i].l1 + ' ' + TONES[i].l2);
  }
  let cur = 0;
  function applyTone(i, instant) {
    const t = TONES[i]; cur = i;
    hero.dataset.tone = i;
    if (instant) { hero.style.setProperty('--bg', t.bg); hero.style.setProperty('--fg', t.fg); hero.style.setProperty('--acc', t.acc); }
    tabs.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    tagEl.textContent = t.tag;
  }

  /* header colour follows the section under it */
  const darkSel = '.door-scene,.marquee,.ritual,.reviews,.visit,.foot';
  function headerTone() {
    if (!top) return;
    const el = document.elementsFromPoint(innerWidth / 2, 90).find(e => !e.closest('.top'));
    const sec = el && el.closest('section,footer,.marquee');
    let dark = sec ? sec.matches(darkSel) : false;
    if (sec === hero) dark = !!TONES[cur].dark;
    top.classList.toggle('is-dark', dark);
  }
  addEventListener('scroll', headerTone, { passive: true });

  const G = window.gsap, ST = window.ScrollTrigger;
  if (!G || !ST || reduce) {
    setText(0);
    tabs.forEach((b, i) => b.addEventListener('click', () => {
      const t = TONES[i]; applyTone(i, true); setText(i); wordEl.textContent = t.word;
      const im = $('img', frame); im.src = t.img; im.alt = t.alt; headerTone();
    }));
    if (pauseBtn) pauseBtn.hidden = true;
    $$('[data-split]').forEach(splitEl);
    headerTone();
    return;
  }

  /* ================= GSAP ================= */
  G.registerPlugin(ST);

  /* hero cycle */
  const D = 4;
  let prog, paused = false, inView = true, busy = false;
  function startProg() {
    prog && prog.kill();
    const bar = $('.bar i', tabs[cur]);
    tabs.forEach(b => $('.bar i', b).style.transform = '');
    prog = G.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: D, ease: 'none', paused: paused || !inView, onComplete: () => go((cur + 1) % TONES.length) });
  }
  function go(i) {
    if (busy) return; if (i === cur) { startProg(); return; }
    busy = true;
    const t = TONES[i], old = $$('.hero-title .ch'), oldImg = $('img', frame);
    const im = new Image(); im.src = t.img; im.alt = t.alt; im.style.cssText = 'position:absolute;inset:0';
    frame.appendChild(im);
    applyTone(i);
    const tl = G.timeline({ onComplete: () => { oldImg.remove(); busy = false; startProg(); } });
    tl.to(old, { yPercent: 110, duration: .35, stagger: .012, ease: 'power2.in' }, 0)
      .to(wordEl, { yPercent: 30, opacity: 0, duration: .35, ease: 'power2.in' }, 0)
      .fromTo(im, { clipPath: 'inset(100% 0 0 0)', scale: 1.3 }, { clipPath: 'inset(0% 0 0 0)', scale: 1.08, duration: 1, ease: 'power4.inOut' }, 0)
      .to(oldImg, { scale: 1.2, duration: 1, ease: 'power4.inOut' }, 0)
      .to(hero, { '--bg': t.bg, '--fg': t.fg, '--acc': t.acc, duration: .8, ease: 'power2.inOut', onUpdate: headerTone }, .1)
      .add(() => {
        wordEl.textContent = t.word; setText(i);
        G.fromTo($$('.hero-title .ch'), { yPercent: -115, rotation: -6 }, { yPercent: 0, rotation: 0, duration: .75, stagger: .025, ease: 'back.out(1.6)' });
        G.fromTo(wordEl, { yPercent: -30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .9, ease: 'power3.out' });
        G.fromTo(tagEl, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: .6 });
      }, .38);
  }
  tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  pauseBtn.addEventListener('click', () => {
    paused = !paused; pauseBtn.setAttribute('aria-pressed', String(paused));
    $('.sr', pauseBtn).textContent = paused ? 'Retomar troca automática' : 'Pausar troca automática';
    if (prog) paused ? prog.pause() : (inView && prog.resume());
  });
  ST.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: s => { inView = s.isActive; if (prog) (inView && !paused) ? prog.resume() : prog.pause(); } });

  /* arch line length for draw-in */
  const archPath = $('.arch-line path'), aLen = archPath.getTotalLength();
  G.set(archPath, { strokeDasharray: aLen, strokeDashoffset: aLen });

  /* preloader then intro */
  setText(0);
  const intro = G.timeline({ paused: true });
  intro.from('.hero-title .ch', { yPercent: 115, duration: .9, stagger: .03, ease: 'power4.out' }, 0)
    .fromTo('.arch-frame', { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)', duration: 1.4, ease: 'power4.inOut' }, 0)
    .from('.arch-frame img', { scale: 1.5, duration: 1.8, ease: 'power3.out' }, 0)
    .to(archPath, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, .3)
    .from('.hero-word span', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out' }, .2)
    .from('.hero .eyebrow, .hero-sub, .hero-actions, .arch-tag', { y: 26, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }, .5)
    .from('.hero-foot', { y: 24, autoAlpha: 0, duration: .7, ease: 'power3.out' }, .8)
    .add(startProg);
  const pre = $('.preloader');
  if (pre) {
    pre.style.animation = 'none';
    const p = $('.pre-arch path');
    G.timeline()
      .to(p, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
      .from('.pre-word', { y: 20, opacity: 0, duration: .8, ease: 'power3.out' }, .3)
      .to('.pre-arch, .pre-word', { opacity: 0, y: -16, duration: .4 }, 1.25)
      .to('.door-l', { xPercent: -100, duration: 1, ease: 'power4.inOut' }, 1.4)
      .to('.door-r', { xPercent: 100, duration: 1, ease: 'power4.inOut' }, 1.4)
      .add(() => intro.play(), 1.7)
      .add(() => { pre.style.display = 'none'; }, 2.45);
    setTimeout(() => { if (pre.style.display !== 'none') { pre.style.display = 'none'; intro.play(); } }, 4200);
  } else intro.play();

  /* sticky driver helper */
  function driver(sel, drvSel, stageSel, steps, onP, snap) {
    const sec = $(sel), drv = $(drvSel, sec), stage = $(stageSel, sec);
    if (!sec || !drv || !stage) return null;
    sec.classList.add('is-live');
    const size = () => { drv.style.height = (stage.offsetHeight + steps * Math.max(420, innerHeight * .8)) + 'px'; };
    size(); ST.addEventListener('refreshInit', size);
    return ST.create({ trigger: drv, start: 'top top', end: 'bottom bottom', onUpdate: s => onP(s.progress),
      snap: snap ? { snapTo: 1 / steps, duration: { min: .2, max: .5 }, ease: 'power2.out', delay: .08 } : false });
  }

  /* door opens */
  const ds = $('.door-scene'), kick = $('.door-kicker');
  const ease = G.parseEase('power2.inOut');
  driver('.door-scene', '.door-driver', '.door-stage', 2, p => {
    const e = ease(G.utils.clamp(0, 1, p / .7));
    ds.style.setProperty('--dx', (36 * (1 - e)).toFixed(2) + '%');
    ds.style.setProperty('--dt', (22 * (1 - e)).toFixed(2) + '%');
    ds.style.setProperty('--dr', Math.round(600 * (1 - e)) + 'px');
    ds.style.setProperty('--ds', (1.25 - .25 * e).toFixed(3));
    ds.style.setProperty('--dto', G.utils.clamp(0, 1, (p - .5) / .3).toFixed(3));
    kick.style.opacity = 1 - G.utils.clamp(0, 1, p / .3);
  });

  /* marquee with scroll velocity */
  let vel = 0; ST.create({ onUpdate: s => { vel = s.getVelocity(); } });
  const mq = $('.mq-track');
  mq.innerHTML += mq.innerHTML;
  let mx = 0, mon = false;
  ST.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onToggle: s => { mon = s.isActive; } });
  G.ticker.add(() => { vel *= .92; if (!mon) return; const half = mq.scrollWidth / 2; mx -= .7 + Math.min(Math.abs(vel) / 240, 10); if (mx <= -half) mx += half; mq.style.transform = `translate3d(${mx}px,0,0)`; });

  /* manifesto words */
  const mf = $('[data-words]');
  mf.setAttribute('aria-label', mf.textContent);
  mf.innerHTML = mf.textContent.split(' ').map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  G.fromTo($$('.w', mf), { opacity: .12, filter: 'blur(8px)', y: 12 }, { opacity: 1, filter: 'blur(0px)', y: 0, stagger: .1, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 85%', end: 'bottom 45%', scrub: true } });

  /* section titles */
  $$('[data-split]').forEach(el => {
    const ch = splitEl(el);
    G.from(ch, { yPercent: 115, duration: .9, stagger: .02, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });

  /* photo deck */
  const cards = $$('.dcard'), N = cards.length, dCount = $('.deck-count b'), dCap = $('.deck-cap');
  let dIdx = -1;
  function deck(p) {
    const t = p * (N - 1);
    cards.forEach((c, i) => {
      const d = t - i; c.style.zIndex = N - i;
      if (d > 0) { const k = Math.min(d, 1.2); c.style.transform = `translate3d(${-k * 115}%,${-k * 12}%,0) rotate(${-k * 16}deg)`; c.style.opacity = String(Math.max(0, 1 - k * 1.1)); c.style.filter = ''; }
      else { const k = Math.min(-d, 3); c.style.transform = `translate3d(${k * 2.5}%,${-k * 6}%,0) scale(${1 - k * .06}) rotate(${(i % 2 ? 1 : -1) * k * 2.5}deg)`; c.style.filter = `brightness(${1 - k * .18})`; c.style.opacity = k >= 3 ? '0' : '1'; }
      c.tabIndex = Math.round(t) === i ? 0 : -1;
    });
    const i = Math.round(t);
    if (i !== dIdx) { dIdx = i; dCount.textContent = String(i + 1).padStart(2, '0'); dCap.textContent = cards[i].dataset.cap; }
  }
  const deckST = driver('.deck-scene', '.deck-driver', '.deck-stage', N - 1, deck, true);
  deck(0);

  /* care cards */
  G.set('.ccard, .mf-values li, .amen li, .rv-quote, .faq-list details', { opacity: 0 });
  const rise = sel => ST.batch(sel, { start: 'top 88%', once: true, onEnter: els => G.fromTo(els, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity' }) });
  ['.ccard', '.mf-values li', '.amen li', '.rv-quote', '.faq-list details'].forEach(rise);
  G.from('.cc-pop', { clipPath: 'inset(100% 0 0 0 round 999px 999px 18px 18px)', duration: 1.3, stagger: .12, ease: 'power4.out', scrollTrigger: { trigger: '.ccards', start: 'top 80%', once: true } });

  /* ritual path draws with scroll, nodes light up */
  const pf = $('.path-fg'), pLen = pf.getTotalLength(), nodes = $$('.nodes li');
  G.set(pf, { strokeDasharray: pLen, strokeDashoffset: pLen });
  G.set(nodes, { opacity: .25 });
  ST.create({ trigger: '.path-wrap', start: 'top 75%', end: 'bottom 60%', scrub: true, onUpdate: s => {
    pf.style.strokeDashoffset = pLen * (1 - s.progress);
    nodes.forEach((n, i) => { const on = s.progress >= [.02, .45, .9][i]; if (n._on !== on) { n._on = on; G.to(n, { opacity: on ? 1 : .25, y: on ? 0 : 10, duration: .5 }); } });
  } });

  /* hours bars + counters */
  $$('.bar-row i').forEach(b => b.style.setProperty('--w', 0));
  G.to('.bar-row i', { '--w': (i, el) => el.style.getPropertyValue('--b') || getComputedStyle(el).getPropertyValue('--b'), duration: 1.3, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.bars', start: 'top 80%', once: true } });
  $$('[data-count]').forEach(el => {
    const v = parseFloat(el.dataset.count), dec = el.dataset.dec, o = { v: 0 };
    const f = n => dec ? n.toFixed(1).replace('.', ',') : String(Math.round(n));
    el.textContent = f(0);
    G.to(o, { v, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = f(o.v); }, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* wordmark: outline letters fill with velvet, one by one */
  const wm = $$('.wordmark span');
  wm.forEach(s => s.style.setProperty('--fill', '0%'));
  G.to(wm, { '--fill': '100%', stagger: .25, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top 95%', end: 'bottom bottom', scrub: true } });
  G.from(wm, { yPercent: 40, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  G.to('.badge > svg:first-child', { rotation: 360, duration: 20, repeat: -1, ease: 'none' });

  /* magnetic pills */
  if (fine) $$('.pill').forEach(p => {
    const xT = G.quickTo(p, 'x', { duration: .5, ease: 'power3' }), yT = G.quickTo(p, 'y', { duration: .5, ease: 'power3' });
    p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * .2); yT((e.clientY - r.top - r.height / 2) * .32); });
    p.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });

  /* page wipe to legal pages */
  const wipe = $('.wipe');
  $$('a.go').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    G.fromTo(wipe, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .7, ease: 'power3.inOut', onComplete: () => { location.href = a.href; } });
  }));
  addEventListener('pageshow', e => { if (e.persisted) G.set(wipe, { clipPath: 'inset(100% 0 0 0)' }); });

  headerTone();
  addEventListener('load', () => ST.refresh());
})();
