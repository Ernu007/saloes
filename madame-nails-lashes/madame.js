/* Madame Nails and Lashes v2 motion engine (2026-12-12).
   One owner per animated element, native scroll, sticky drivers (no GSAP pin).
   Without GSAP or with reduced motion: no .is-live, all content in flow. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = 'https://wa.me/258849904684?text=';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  $$('[data-wa]').forEach(a => { a.href = WA + encodeURIComponent(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  /* lightbox */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const openLB = (src, alt, cap) => { if (!lb || !lb.showModal) return; lbImg.src = src; lbImg.alt = alt; lbCap.textContent = cap; lb.showModal(); };
  $('.lb-close', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  $$('.g-item').forEach(b => b.addEventListener('click', () => { const im = $('img', b); openLB(im.src, im.alt, b.dataset.cap); }));
  const more = $('.wall-more'), extra = $$('.w-item.is-more');
  extra.forEach(b => b.hidden = true);
  if (more) more.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') === 'true';
    extra.forEach(b => b.hidden = open);
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? 'Ver mais ' + extra.length + ' trabalhos' : 'Mostrar menos';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* price tabs (work without GSAP too) */
  const tabs = $$('.p-tabs button'), lists = $$('.p-list');
  let showList = (cat) => { lists.forEach(l => l.classList.toggle('is-on', l.dataset.cat === cat)); };
  function selectTab(btn, focus) {
    tabs.forEach(t => { const on = t === btn; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    if (focus) btn.focus();
    showList(btn.dataset.cat);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
    });
  });
  selectTab(tabs[0]);

  /* split helper keeping <em> */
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
  const spot = $('.spot');
  if (!G || !ST || reduce) { spot && spot.classList.add('no-spot'); return; }
  G.registerPlugin(ST);

  /* ---------- hero ---------- */
  const mega = $('.mega-word');
  const letters = [...mega.textContent];
  mega.innerHTML = letters.map((c, i) => `<span class="ch" style="--i:${i};--n:${letters.length}">${c}</span>`).join('');
  mega.classList.add('is-split');
  const megaCh = $$('.ch', mega);
  const heroLine = splitEl($('.hero-line'));
  const intro = G.timeline({ paused: true });
  intro.from(megaCh, { yPercent: 110, rotationX: -80, opacity: 0, duration: 1.1, stagger: .07, ease: 'power4.out', transformOrigin: '50% 100%' }, 0)
    .from(heroLine, { yPercent: 115, duration: .8, stagger: .015, ease: 'power3.out' }, .45)
    .from('.hero .eyebrow, .hero-sub, .hero-actions', { y: 26, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }, .6)
    .from('.spot', { clipPath: 'inset(50% 50% 50% 50% round 18px)', duration: 1.2, ease: 'power4.inOut' }, .3)
    .from('.chip', { scale: 0, opacity: 0, duration: .7, stagger: .12, ease: 'back.out(2)' }, 1.1);

  /* mega word chrome follows the pointer */
  if (fine) addEventListener('pointermove', e => {
    const x = (e.clientX / innerWidth * 60 + 20).toFixed(1) + '%';
    mega.style.setProperty('--shift', ((e.clientX / innerWidth - .5) * 30).toFixed(1) + '%'); $('.f-word').style.setProperty('--fx', x);
  }, { passive: true });

  /* spotlight: colour appears where the cursor is, wanders on its own otherwise */
  const S = { x: 50, y: 50, r: 0 }, apply = () => { spot.style.setProperty('--sx', S.x + '%'); spot.style.setProperty('--sy', S.y + '%'); spot.style.setProperty('--sr', S.r + 'px'); };
  let wander, inside = false;
  const startWander = () => { wander && wander.kill(); wander = G.timeline({ repeat: -1, yoyo: true, onUpdate: apply }).to(S, { x: 30, y: 35, duration: 2.6, ease: 'sine.inOut' }).to(S, { x: 68, y: 40, duration: 2.6, ease: 'sine.inOut' }).to(S, { x: 55, y: 72, duration: 2.6, ease: 'sine.inOut' }); };
  G.to(S, { r: () => spot.offsetWidth * .3, duration: 1.2, delay: 2.6, ease: 'power3.out', onUpdate: apply, onComplete: startWander });
  if (fine) {
    spot.addEventListener('pointerenter', () => { inside = true; wander && wander.pause(); G.to(S, { r: spot.offsetWidth * .26, duration: .5, onUpdate: apply }); });
    spot.addEventListener('pointermove', e => { const r = spot.getBoundingClientRect(); G.to(S, { x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100, duration: .4, ease: 'power3.out', onUpdate: apply }); });
    spot.addEventListener('pointerleave', () => { inside = false; G.to(S, { r: spot.offsetWidth * .3, duration: .6, onUpdate: apply, onComplete: () => !inside && wander && wander.resume() }); });
  }
  $$('.chip').forEach((c, i) => G.to(c, { y: i % 2 ? -14 : 14, x: i % 2 ? 8 : -8, duration: 2.4 + i * .5, ease: 'sine.inOut', yoyo: true, repeat: -1 }));

  /* ---------- preloader: the eye opens ---------- */
  const pre = $('.preloader');
  pre.style.animation = 'none';
  const lashes = $$('.lashes path');
  lashes.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const eyeLine = $('.eye-line'), eL = eyeLine.getTotalLength();
  G.set(eyeLine, { strokeDasharray: eL, strokeDashoffset: eL });
  G.timeline()
    .to(eyeLine, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, 0)
    .to('.lid-path', { attr: { d: 'M10 70 C 70 10, 170 10, 230 70 C 170 130, 70 130, 10 70Z' }, duration: .7, ease: 'power3.out' }, .7)
    .to(lashes, { strokeDashoffset: 0, duration: .45, stagger: .05, ease: 'power2.out' }, .9)
    .from('.pre-word', { letterSpacing: '1.4em', opacity: 0, duration: .9, ease: 'power3.out' }, .9)
    .to('.eye', { scale: 14, opacity: 0, duration: .9, ease: 'power3.in' }, 1.9)
    .to(pre, { opacity: 0, duration: .5 }, 2.35)
    .add(() => intro.play(), 2.2)
    .add(() => { pre.style.display = 'none'; }, 2.9);
  setTimeout(() => { if (pre.style.display !== 'none') { pre.style.display = 'none'; intro.play(); } }, 4400);

  /* ---------- marquee ---------- */
  let vel = 0; ST.create({ onUpdate: s => { vel = s.getVelocity(); } });
  const mq = $('.mq'); mq.innerHTML += mq.innerHTML;
  let mx = 0, mon = false;
  ST.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onToggle: s => { mon = s.isActive; } });
  G.ticker.add(() => { vel *= .92; if (!mon) return; const half = mq.scrollWidth / 2; mx -= .8 + Math.min(Math.abs(vel) / 220, 11); if (mx <= -half) mx += half; mq.style.transform = `translate3d(${mx}px,0,0)`; });

  /* ---------- section titles ---------- */
  $$('[data-split]:not(.hero-line)').forEach(el => {
    const ch = splitEl(el);
    G.from(ch, { yPercent: 115, duration: .8, stagger: .015, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
  });

  /* ---------- worlds: vertical scroll moves the track sideways ---------- */
  const ws = $('.worlds'), drv = $('.w-driver', ws), stage = $('.w-stage', ws), track = $('.w-track', ws), wCount = $('.w-count b'), wBar = $('.w-bar i');
  ws.classList.add('is-live');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const sizeW = () => { drv.style.height = (stage.offsetHeight + dist()) + 'px'; };
  sizeW(); ST.addEventListener('refreshInit', sizeW);
  let wI = -1;
  ST.create({ trigger: drv, start: 'top top', end: 'bottom bottom', scrub: true,
    snap: { snapTo: 1 / 3, duration: { min: .2, max: .5 }, ease: 'power2.out', delay: .08 },
    onUpdate: s => {
      track.style.transform = `translate3d(${-s.progress * dist()}px,0,0)`;
      wBar.style.transform = `scaleX(${s.progress})`;
      const i = Math.round(s.progress * 3); if (i !== wI) { wI = i; wCount.textContent = String(i + 1).padStart(2, '0'); }
    } });

  /* ---------- gallery columns at three speeds ---------- */
  $$('.col').forEach(c => G.fromTo(c, { y: -parseFloat(c.dataset.speed) }, { y: parseFloat(c.dataset.speed), ease: 'none', scrollTrigger: { trigger: '.cols', start: 'top bottom', end: 'bottom top', scrub: true } }));
  G.from('.cols .g-item', { clipPath: 'inset(100% 0 0 0 round 18px)', duration: 1.2, stagger: .08, ease: 'power4.out', scrollTrigger: { trigger: '.cols', start: 'top 80%', once: true } });

  /* ---------- prices: split-flap digits ---------- */
  $$('.p-list b').forEach(b => { b.setAttribute('aria-label', b.textContent + ' meticais'); b.dataset.v = b.textContent; b.innerHTML = [...b.textContent].map(d => `<span class="flap" aria-hidden="true">${d}</span>`).join(''); });
  function flip(list) {
    $$('.flap', list).forEach((f, k) => {
      const final = f.closest('b').dataset.v[[...f.parentNode.children].indexOf(f)];
      let n = 0; const steps = 6 + (k % 4) * 2;
      const id = setInterval(() => { f.textContent = n >= steps ? final : String((Math.random() * 10) | 0); if (n++ >= steps) clearInterval(id); }, 45);
    });
    G.fromTo($$('li', list), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: 'power3.out', clearProps: 'transform,opacity' });
  }
  const baseShow = showList;
  showList = cat => { baseShow(cat); const l = lists.find(x => x.dataset.cat === cat); if (l && boardSeen) flip(l); };
  let boardSeen = false;
  ST.create({ trigger: '.board', start: 'top 80%', once: true, onEnter: () => { boardSeen = true; flip(lists.find(l => l.classList.contains('is-on'))); } });

  /* ---------- chrome photo zoom ---------- */
  G.to('.chrome-photo img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.chrome', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- studio: venetian blinds open ---------- */
  const blinds = $('.blinds');
  for (let i = 0; i < 8; i++) { const b = document.createElement('i'); b.className = 'blind'; b.style.cssText = `top:${i * 12.5}%;height:12.6%;background:var(--bone);transform-origin:${i % 2 ? 'top' : 'bottom'}`; blinds.appendChild(b); }
  G.to('.blind', { scaleY: 0, duration: 1, stagger: .07, ease: 'power3.inOut', scrollTrigger: { trigger: blinds, start: 'top 75%', once: true } });

  /* ---------- route: line draws, stops light up ---------- */
  const lf = $('.line-fg'), lL = lf.getTotalLength(), stops = $$('.stops li');
  G.set(lf, { strokeDasharray: lL, strokeDashoffset: lL });
  ST.create({ trigger: '.line', start: 'top 80%', end: 'top 35%', scrub: true, onUpdate: s => {
    lf.style.strokeDashoffset = lL * (1 - s.progress);
    stops.forEach((li, i) => li.classList.toggle('on', s.progress >= [0.02, .5, .97][i]));
  } });

  /* ---------- reveals ---------- */
  G.set('.v-card, .p-foot, .sec-sub', { opacity: 0 });
  ['.v-card', '.p-foot', '.sec-sub'].forEach(sel => ST.batch(sel, { start: 'top 88%', once: true, onEnter: els => G.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity' }) }));
  G.from('.f-word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.f-word', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ---------- magnetic pills ---------- */
  if (fine) $$('.pill').forEach(p => {
    const xT = G.quickTo(p, 'x', { duration: .5, ease: 'power3' }), yT = G.quickTo(p, 'y', { duration: .5, ease: 'power3' });
    p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * .22); yT((e.clientY - r.top - r.height / 2) * .35); });
    p.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });

  addEventListener('load', () => ST.refresh());
})();
