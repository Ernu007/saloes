(() => {
  const d = document, root = d.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const WA = 'https://wa.me/message/NMQRQLTUN3BTO1';
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* ---------- GSAP: local copy first, CDN only if the local file failed ---------- */
  const CDN = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/';
  const load = src => new Promise((ok, no) => { const s = d.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; d.head.appendChild(s); });
  const libs = (window.gsap && window.ScrollTrigger) ? Promise.resolve() : Promise.race([
    (window.gsap ? Promise.resolve() : load(CDN + 'gsap.min.js')).then(() => window.ScrollTrigger || load(CDN + 'ScrollTrigger.min.js')),
    new Promise(r => setTimeout(r, 3000))
  ]).catch(() => {});

  /* ---------- preloader (runs before libs) ---------- */
  const pre = $('#pre'), preN = $('#pre-n'), preFill = $('#pre-fill');
  let preDone = false, booted = false, introRan = false;
  const tryIntro = () => { if (preDone && booted && !introRan) { introRan = true; intro(); } };
  const finishPre = () => { if (preDone) return; preDone = true; pre.classList.add('done'); tryIntro(); };
  {
    const t0 = performance.now(), D = RM ? 500 : 1350;
    const tick = t => {
      const p = Math.min(1, (t - t0) / D), e = ease(p);
      preN.textContent = Math.round(e * 100);
      preFill.setAttribute('y', 440 - 440 * e);
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finishPre, 160);
    };
    requestAnimationFrame(tick);
    setTimeout(finishPre, 3500);
  }

  let G = false;
  function intro() {
    if (!G) { root.classList.add('nog'); return; }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (RM) {
      tl.to('.wl', { opacity: 1, y: 0, duration: .9, stagger: .03 })
        .to('.win', { opacity: 1, y: 0, duration: 1 }, .1)
        .from('.hero-b > *, .hero-k span', { opacity: 0, duration: .8, stagger: .06 }, .2)
        .from('.hero .obj img', { opacity: 0, duration: 1 }, .3);
      return;
    }
    tl.to('.wl', { y: 0, opacity: 1, duration: 1.2, stagger: .05 })
      .to('.win', { y: 0, opacity: 1, duration: 1.4, stagger: .12 }, .2)
      .from('.hero .obj img', { opacity: 0, scale: .6, rotate: '-=25', duration: 1.5, stagger: .14 }, .45)
      .from('.hero-k span', { y: 16, opacity: 0, duration: .8, stagger: .08 }, .4)
      .from('.hero-b > *', { y: 30, opacity: 0, duration: 1, stagger: .1 }, .5)
      .from('.seal', { scale: .6, opacity: 0, duration: 1 }, .8);
    $$('.win img').forEach((im, i) => {
      gsap.to(im, { yPercent: [-8, -16, -11][i] || -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    gsap.to('.word', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  libs.then(boot);

  function boot() {
    G = !!(window.gsap && window.ScrollTrigger);
    if (G) { gsap.registerPlugin(ScrollTrigger); } else root.classList.add('nog');

    /* header + floating CTA */
    const hd = $('#hd'), fab = $('#fab');
    const vis = new Set();
    const onScroll = () => {
      hd.classList.toggle('is-solid', scrollY > innerHeight * .85);
      fab.classList.toggle('on', scrollY > innerHeight * .9 && !vis.size);
    };
    if ('IntersectionObserver' in window) {
      const fio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); onScroll(); }, { threshold: .12 });
      ['#fim', '.ft'].forEach(s => { const el = $(s); if (el) fio.observe(el); });
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* manifesto words */
    const man = $('#man-t');
    if (man) man.innerHTML = man.textContent.trim().split(/\s+/).map(w => '<span class="w">' + w + '</span>').join(' ');

    /* marquee skew by scroll velocity */
    const mq = $('.mq');
    if (G && !RM && mq) {
      let sk = 0, tgt = 0;
      ScrollTrigger.create({ onUpdate: s => { tgt = clamp(s.getVelocity() / -260, -7, 7); } });
      gsap.ticker.add(() => { sk += (tgt - sk) * .12; tgt *= .9; mq.style.setProperty('--sk', sk.toFixed(2) + 'deg'); });
    }

    /* manifesto scrub (reduced motion: a gentle fade instead) */
    if (G && man) {
      if (!RM) gsap.to($$('.w', man), { opacity: 1, ease: 'none', stagger: .08, scrollTrigger: { trigger: man, start: 'top 82%', end: 'bottom 48%', scrub: true } });
      else gsap.to($$('.w', man), { opacity: 1, duration: 1.2, stagger: .02, scrollTrigger: { trigger: man, start: 'top 80%' } });
    }

    /* real-object parallax: one owner (this loop) for every .obj transform */
    const objs = $$('.obj');
    let mx = 0, my = 0, tmx = 0, tmy = 0;
    if (!RM) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });
    const par = () => {
      mx += (tmx - mx) * .06; my += (tmy - my) * .06;
      const vh = innerHeight, k = (RM ? .25 : 1) * (innerWidth < 760 ? .55 : 1);
      for (const o of objs) {
        const r = o.parentElement.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) continue;
        const dp = +o.dataset.d * k, c = r.top + r.height / 2 - vh / 2;
        o.style.transform = 'translate3d(' + (mx * dp * -30).toFixed(1) + 'px,' + (-c * dp * .2 + my * dp * -20).toFixed(1) + 'px,0) rotate(' + (c * dp * -.008).toFixed(2) + 'deg)';
      }
      requestAnimationFrame(par);
    };
    requestAnimationFrame(par);

    /* the circle wave (reference n05): new colour grows from the object outwards */
    const wave = (el, color, x, y, done) => {
      if (el._t) { clearTimeout(el._t); el._done && el._done(); }
      el.style.setProperty('--wbg', color); el.style.setProperty('--wx', x + 'px'); el.style.setProperty('--wy', y + 'px');
      el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
      el._done = () => { el._t = 0; el._done = null; done(); el.classList.remove('go'); };
      el._t = setTimeout(el._done, 980);
    };

    /* signatures: sticky stage, one owner (this scroll handler) */
    const sig = $('#assinaturas'), driver = $('#driver'), stage = $('#stage'), chs = $$('.ch'), N = chs.length, bar = $('#sig-bar'), sigI = $('#sig-i'), sigWave = $('#sig-wave');
    let cur = -1;
    const sizeDriver = () => { driver.style.height = (stage.offsetHeight + (N - 1) * Math.max(480, innerHeight * .85)) + 'px'; };
    const setCh = i => {
      if (i === cur) return;
      const first = cur < 0; cur = i;
      chs.forEach((c, k) => c.classList.toggle('is-on', k === i));
      const c = chs[i];
      sig.style.setProperty('--cink', c.dataset.ink); sig.style.setProperty('--cacc', c.dataset.acc);
      sigI.textContent = String(i + 1).padStart(2, '0');
      const apply = () => sig.style.setProperty('--cbg', c.dataset.bg);
      if (first || RM) { apply(); return; }
      const ph = $('.ch-ph', c).getBoundingClientRect(), s = stage.getBoundingClientRect();
      wave(sigWave, c.dataset.bg, ph.left + ph.width / 2 - s.left, ph.top + ph.height / 2 - s.top, apply);
    };
    const drv = () => {
      const total = driver.offsetHeight - stage.offsetHeight;
      const p = total > 0 ? clamp(-driver.getBoundingClientRect().top / total, 0, 1) : 0;
      setCh(Math.min(N - 1, Math.round(p * (N - 1))));
      bar.style.transform = 'scaleX(' + ((p * (N - 1) + 1) / N).toFixed(3) + ')';
    };
    sizeDriver(); drv();
    addEventListener('scroll', drv, { passive: true });
    addEventListener('resize', () => { sizeDriver(); drv(); });
    if (G) {
      ScrollTrigger.addEventListener('refreshInit', sizeDriver);
      ScrollTrigger.create({
        trigger: driver, start: 'top top', end: () => '+=' + (driver.offsetHeight - stage.offsetHeight), invalidateOnRefresh: true,
        snap: { snapTo: v => Math.round(v * (N - 1)) / (N - 1), inertia: false, duration: { min: .2, max: .6 }, delay: .1 }
      });
    }

    /* counters */
    const nums = $$('.num b');
    if ('IntersectionObserver' in window) {
      nums.forEach(b => { b.textContent = '0'; });
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        const b = e.target, n = +b.dataset.n, t0 = performance.now(), D = RM ? 700 : 1500;
        const step = t => { const p = Math.min(1, (t - t0) / D); b.textContent = fmt(Math.round(n * ease(p))); if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }), { threshold: .6 });
      nums.forEach(b => io.observe(b));
    }

    /* final wordmark reveal */
    if (G) {
      if (!RM) gsap.to('#fin-w', { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '#fim', start: 'top 78%', end: 'center 55%', scrub: true } });
      else gsap.to('#fin-w', { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '#fim', start: 'top 70%' } });
    }

    /* gallery: reveal, filter, lightbox */
    const gis = $$('.gi');
    if ('IntersectionObserver' in window) {
      gis.forEach(g => g.classList.add('rv'));
      const gio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); gio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      gis.forEach((g, i) => { g.style.transitionDelay = (i % 4) * 70 + 'ms'; gio.observe(g); });
    }
    $$('.fl').forEach(b => b.addEventListener('click', () => {
      $$('.fl').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f;
      gis.forEach(g => { g.classList.toggle('off', f !== 'all' && g.dataset.f !== f); g.classList.add('in'); });
      if (G) ScrollTrigger.refresh();
    }));
    const lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
    gis.forEach(g => g.addEventListener('click', () => {
      const im = $('img', g), sp = $('span', g);
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
      lbCap.textContent = sp.firstChild.textContent.trim() + ' · ' + $('b', sp).textContent;
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    }));
    $('#lb-x').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

    booted = true; tryIntro();
    if (G) ScrollTrigger.refresh();
  }

})();
