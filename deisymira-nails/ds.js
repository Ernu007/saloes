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
      ['#estudio', '#fim', '.ft'].forEach(s => { const el = $(s); if (el) fio.observe(el); });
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

    studio(wave);
    booted = true; tryIntro();
    if (G) ScrollTrigger.refresh();
  }

  /* =================== studio: five real nails on a real hand =================== */
  function studio(wave) {
    const st = $('#estudio'), cv = $('#hand'), ctx = cv.getContext('2d'), wrap = $('#hand-wrap');
    const tb = $('#tb'), out = $('#st-out'), filCb = $('#filig'), msgT = $('#msg-t'), resImg = $('#res-img'), resCap = $('#res-cap');
    const stWave = $('#st-wave'), toastEl = $('#toast');
    const IMW = 867, IMH = 880, SC = cv.width / IMW;
    const photo = new Image(); photo.src = 'assets/mao-oficina.webp?v=2';
    /* cuticle point, tip point, half width at the base (pixels of the photo) */
    const NAILS = [[325, 98, 182, 42, 30], [242, 368, 44, 536, 52], [272, 528, 38, 724, 54], [408, 648, 170, 820, 58], [642, 668, 429, 826, 52]].map(([cx, cy, tx, ty, hw]) => {
      const a = Math.atan2(ty - cy, tx - cx);
      return { cx, cy, hw, L: Math.hypot(tx - cx, ty - cy), a, cos: Math.cos(a), sin: Math.sin(a) };
    });
    const PROF = {
      stiletto: t => Math.pow(Math.max(0, 1 - Math.pow(t, 2.4)), .9),
      almond: t => Math.sqrt(Math.max(0, 1 - t * t * t)),
      coffin: t => 1 - .6 * t * t
    };
    const SHN = { stiletto: 'stiletto', coffin: 'coffin', almond: 'amêndoa' };
    const FIN = {
      nude: { bg: '#efe2d8', ink: '#2b1810', acc: '#9a4a2e', n: 'nude', chrome: 0 },
      franc: { bg: '#f2d9dc', ink: '#3a0d1c', acc: '#a3146f', n: 'francesinha rosa com glitter', chrome: 0 },
      magenta: { bg: '#2a0f22', ink: '#f6dbe9', acc: '#e05cb0', n: 'cromado magenta', chrome: 1 },
      gold: { bg: '#2b1a12', ink: '#f3e1cf', acc: '#d9a66b', n: 'rosé com cromado dourado', chrome: 1 },
      holo: { bg: '#dcd8ee', ink: '#221a3a', acc: '#6b4fb8', n: 'holográfico lilás', chrome: 1 }
    };
    const PH = {
      magenta: ['assets/magenta-filigrana.webp', 'Cromado magenta com filigrana · 8 fev 2026', 'Stiletto cromado magenta com filigrana dourada, set real'],
      magentaPlain: ['assets/magenta-sombra.webp', 'Cromado magenta · 27 jan 2026', 'Stiletto cromado magenta, set real'],
      franc: ['assets/francesinha-mao.webp', 'Francesinha rosa com glitter · 4 fev 2026', 'Francesinha rosa com glitter e corações, set real'],
      nude: ['assets/esculpido-nude.webp', 'Nude com relevo esculpido · 8 fev 2026', 'Nude com relevo esculpido em espiral, set real'],
      gold: ['assets/dourado-anel.webp', 'Rosé com ponta dourada · 23 jan 2026', 'Stiletto rosé com ponta cromada dourada, set real'],
      holo: ['assets/holografico-aurora.webp', 'Holográfico lilás · 15 set 2026', 'Cromado holográfico lilás em amêndoa, set real'],
      hearts: ['assets/coracoes-vermelhos.webp', 'Corações pintados à mão · 8 fev 2026', 'Coffin nude com corações bordô pintados à mão, set real'],
      gems: ['assets/pedrarias-stiletto.webp', 'Pedrarias de ponta a ponta · 6 fev 2026', 'Stiletto nude com pedrarias e cristais, set real'],
      pearls: ['assets/dourado-perolas.webp', 'Pérolas douradas e zebra · 22 jan 2026', 'Stiletto mix com pérolas douradas, set real'],
      leaf: ['assets/verde-folhas.webp', 'Folhas 3D e gotas de água · 22 jan 2026', 'Francesinha verde com folhas 3D, set real']
    };
    const NAMES = {
      gem: ['pedra', 'pedras', 'Pedra vermelha'], heart: ['coração', 'corações', 'Coração pintado'],
      pearl: ['pérola dourada', 'pérolas douradas', 'Pérola dourada'], strass: ['strass', 'strass', 'Strass'], leaf: ['folha 3D', 'folhas 3D', 'Folha 3D']
    };
    const SIZE = { gem: .36, heart: .34, pearl: .17, strass: .16, leaf: .4 };
    const FING = ['unha 1', 'unha 2', 'unha 3', 'unha 4', 'unha 5'];

    let shape = 'stiletto', shapeFrom = 'stiletto', shapeK = 1;
    let fin = 'magenta', finFrom = 'magenta', finP = 1, fil = true;
    let sel = null, uid = 0, photoKey = '', activeNail = 3, dirty = true, blob = null, blobT = 0;
    const items = [];
    const say = t => { out.textContent = t; };
    const w = t => { const a = PROF[shapeFrom](t), b = PROF[shape](t); return a + (b - a) * easeIO(shapeK); };

    /* deterministic sparkle positions so redraws do not shimmer randomly */
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const SPK = Array.from({ length: 90 }, () => [rnd(), rnd() * 2 - 1, rnd()]);

    const nailPath = n => {
      const p = new Path2D(), hw = n.hw, L = n.L, S = 28;
      for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + Math.PI * i / 12; const x = -hw * .42 * Math.cos(a), y = hw * Math.sin(a); i ? p.lineTo(x, y) : p.moveTo(x, y); }
      for (let i = 0; i <= S; i++) { const t = i / S; p.lineTo(t * L, hw * w(t)); }
      for (let i = S; i >= 0; i--) { const t = i / S; p.lineTo(t * L, -hw * w(t)); }
      p.closePath(); return p;
    };
    const across = (n, stops) => { const g = ctx.createLinearGradient(0, -n.hw, 0, n.hw); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
    const along = (n, stops) => { const g = ctx.createLinearGradient(-n.hw * .42, 0, n.L, 0); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };

    function paintFinish(n, f, path) {
      const L = n.L, hw = n.hw;
      ctx.save(); ctx.clip(path);
      const box = () => ctx.fillRect(-hw, -hw * 1.1, L + hw * 1.5, hw * 2.2);
      if (f === 'nude' || f === 'franc') {
        ctx.fillStyle = f === 'nude' ? along(n, [[0, '#e9b4a0'], [.55, '#eebba7'], [1, '#f6d6c8']]) : along(n, [[0, '#f1b9c4'], [.6, '#f4c4cd'], [1, '#f8d3da']]);
        box();
        if (f === 'franc') {
          const tip = new Path2D();
          tip.moveTo(L * 1.05, -hw * 1.2);
          for (let i = 0; i <= 20; i++) { const v = -1 + i / 10, u = L * (.56 + .13 * (1 - v * v)); tip.lineTo(u, v * hw * 1.05); }
          tip.lineTo(L * 1.05, hw * 1.2); tip.closePath();
          ctx.fillStyle = '#fffafb'; ctx.fill(tip);
          ctx.save(); ctx.clip(tip);
          SPK.forEach(([a, b, c]) => { const u = L * (.6 + a * .42), v = b * hw * .9; ctx.fillStyle = c > .66 ? 'rgba(231,163,184,.9)' : c > .33 ? 'rgba(201,189,240,.8)' : 'rgba(240,196,138,.8)'; ctx.beginPath(); ctx.arc(u, v, 1 + c * 1.4, 0, 7); ctx.fill(); });
          ctx.restore();
          ctx.strokeStyle = 'rgba(239,176,195,.55)'; ctx.lineWidth = 3;
          ctx.beginPath(); for (let i = 0; i <= 20; i++) { const v = -1 + i / 10, u = L * (.56 + .13 * (1 - v * v)); i ? ctx.lineTo(u, v * hw * 1.05) : ctx.moveTo(u, v * hw * 1.05); } ctx.stroke();
        }
      } else if (f === 'magenta') {
        ctx.fillStyle = across(n, [[0, '#3d0629'], [.18, '#c0257f'], [.34, '#ff9fd8'], [.42, '#ffd6ef'], [.52, '#d6339c'], [.72, '#5a0a3e'], [.88, '#a3146f'], [1, '#2a0420']]); box();
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = along(n, [[0, 'rgba(0,0,0,.55)'], [.22, 'rgba(255,255,255,.35)'], [.45, 'rgba(0,0,0,.25)'], [.7, 'rgba(255,255,255,.45)'], [1, 'rgba(0,0,0,.4)']]); box();
      } else if (f === 'gold') {
        ctx.fillStyle = across(n, [[0, '#4a2a18'], [.16, '#b9805e'], [.32, '#f6d2ac'], [.4, '#fff1dc'], [.5, '#d79f7d'], [.7, '#7a4a2e'], [.86, '#c79052'], [1, '#3d2214']]); box();
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = along(n, [[0, 'rgba(0,0,0,.5)'], [.25, 'rgba(255,255,255,.4)'], [.5, 'rgba(0,0,0,.2)'], [.75, 'rgba(255,255,255,.4)'], [1, 'rgba(0,0,0,.35)']]); box();
      } else if (f === 'holo') {
        ctx.fillStyle = across(n, [[0, '#8f86c8'], [.2, '#cfc6ef'], [.38, '#f6ecff'], [.55, '#a9dbe6'], [.75, '#e9b6ea'], [1, '#8a80c4']]); box();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = along(n, [[0, 'rgba(120,255,220,0)'], [.3, 'rgba(120,255,220,.35)'], [.55, 'rgba(255,170,240,.3)'], [.8, 'rgba(160,200,255,.35)'], [1, 'rgba(255,255,255,.2)']]); box();
        ctx.globalCompositeOperation = 'source-over';
        SPK.slice(0, 40).forEach(([a, b, c]) => { ctx.fillStyle = 'rgba(255,255,255,' + (.35 + c * .5) + ')'; ctx.beginPath(); ctx.arc(L * a, b * hw * w(a) * .9, .6 + c, 0, 7); ctx.fill(); });
      }
      ctx.globalCompositeOperation = 'source-over';
      /* curvature of the nail: darker edges, lit side up */
      ctx.fillStyle = across(n, [[0, 'rgba(30,8,18,.34)'], [.22, 'rgba(30,8,18,.06)'], [.55, 'rgba(255,255,255,0)'], [.82, 'rgba(30,8,18,.08)'], [1, 'rgba(30,8,18,.3)']]); box();
      /* cuticle: skin shadow where the acrylic meets the finger */
      const cg = ctx.createLinearGradient(-hw * .42, 0, L * .16, 0); cg.addColorStop(0, 'rgba(70,30,16,.45)'); cg.addColorStop(1, 'rgba(70,30,16,0)'); ctx.fillStyle = cg; box();
      if (fil) {
        ctx.strokeStyle = '#e2bd6a'; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(60,30,0,.5)'; ctx.shadowBlur = 1.5;
        [[.12, .88, .34, 3.1], [.22, .78, -.36, 2.6]].forEach(([a, b, s, k]) => {
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) { const t = a + (b - a) * i / 40, v = (s + .18 * Math.sin(t * k * 6.3)) * hw * w(t); i ? ctx.lineTo(t * L, v) : ctx.moveTo(t * L, v); }
          ctx.stroke();
        });
        [[.34, .2], [.55, -.15], [.7, .1]].forEach(([t, s]) => { ctx.beginPath(); ctx.arc(t * L, s * hw, hw * .12, .3, 5.2); ctx.stroke(); });
        ctx.shadowBlur = 0;
      }
      /* specular highlight: long sharp stripe on chrome, soft on gel */
      const ch = FIN[f].chrome;
      ctx.filter = ch ? 'blur(1px)' : 'blur(2.4px)';
      ctx.fillStyle = 'rgba(255,255,255,' + (ch ? .75 : .55) + ')';
      ctx.beginPath(); ctx.ellipse(L * .42, hw * .42 * w(.42), L * .3, hw * (ch ? .06 : .09), 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.ellipse(L * .1, hw * .5, hw * .2, hw * .07, 0, 0, 7); ctx.fill();
      ctx.filter = 'none';
      ctx.restore();
    }

    function drawItem(it, n, selected) {
      const t = it.t, u = t * n.L, v = it.s * n.hw * w(t), R = n.hw * SIZE[it.type] * 1.7;
      ctx.save(); ctx.translate(u, v); ctx.rotate(Math.PI / 2 + it.r * Math.PI / 180);
      ctx.shadowColor = 'rgba(20,6,10,.45)'; ctx.shadowBlur = 4; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3;
      let g;
      if (it.type === 'gem') {
        g = ctx.createLinearGradient(-R, -R, R, R); g.addColorStop(0, '#ff6a88'); g.addColorStop(.5, '#c3123b'); g.addColorStop(1, '#4e0214');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -R); ctx.lineTo(R * .72, -R * .1); ctx.lineTo(0, R); ctx.lineTo(-R * .72, -R * .1); ctx.closePath(); ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(0, -R); ctx.lineTo(R * .28, -R * .1); ctx.lineTo(0, R * .55); ctx.lineTo(-R * .28, -R * .1); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(-R * .22, -R * .4, R * .1, 0, 7); ctx.fill();
      } else if (it.type === 'heart') {
        const k = R / 12; ctx.scale(k, k);
        g = ctx.createLinearGradient(-12, -12, 12, 12); g.addColorStop(0, '#b3203f'); g.addColorStop(1, '#5e0a20'); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-15, 0, -12, -13, -4, -11.5); ctx.bezierCurveTo(-1.6, -11, 0, -8.5, 0, -7); ctx.bezierCurveTo(0, -8.5, 1.6, -11, 4, -11.5); ctx.bezierCurveTo(12, -13, 15, 0, 0, 10); ctx.fill();
        ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(255,160,180,.75)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-7, -6.5); ctx.quadraticCurveTo(-5, -9, -2.6, -7.8); ctx.stroke();
      } else if (it.type === 'pearl') {
        g = ctx.createRadialGradient(-R * .35, -R * .35, R * .1, 0, 0, R); g.addColorStop(0, '#fff6d8'); g.addColorStop(.45, '#e0b65a'); g.addColorStop(1, '#7a5418');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
      } else if (it.type === 'strass') {
        g = ctx.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#cfd6e4'); g.addColorStop(1, '#5d6476');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
        ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -R * 2); ctx.lineTo(0, R * 2); ctx.moveTo(-R * 2, 0); ctx.lineTo(R * 2, 0); ctx.stroke();
      } else if (it.type === 'leaf') {
        g = ctx.createLinearGradient(-R, -R, R, R); g.addColorStop(0, '#c3e09a'); g.addColorStop(1, '#2f6a22'); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(0, -R); ctx.bezierCurveTo(R * .8, -R * .55, R * .8, R * .55, 0, R); ctx.bezierCurveTo(-R * .8, R * .55, -R * .8, -R * .55, 0, -R); ctx.fill();
        ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(25,55,18,.8)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -R * .85); ctx.lineTo(0, R * .85); ctx.moveTo(0, -R * .3); ctx.lineTo(R * .35, -R * .6); ctx.moveTo(0, R * .15); ctx.lineTo(-R * .35, -R * .15); ctx.moveTo(0, R * .5); ctx.lineTo(R * .35, R * .2); ctx.stroke();
      }
      if (selected) {
        ctx.shadowColor = 'transparent'; ctx.setLineDash([3, 3]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0, 0, R * 1.18, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
    }

    function render() {
      ctx.setTransform(SC, 0, 0, SC, 0, 0);
      ctx.clearRect(0, 0, IMW, IMH);
      if (photo.complete && photo.naturalWidth) ctx.drawImage(photo, 0, 0, IMW, IMH);
      else { ctx.fillStyle = '#e8e4e6'; ctx.fillRect(0, 0, IMW, IMH); }
      NAILS.forEach((n, i) => {
        ctx.save(); ctx.translate(n.cx, n.cy); ctx.rotate(n.a);
        const path = nailPath(n);
        ctx.save(); ctx.shadowColor = 'rgba(45,22,12,.32)'; ctx.shadowBlur = 16 * SC; ctx.shadowOffsetX = 3 * SC; ctx.shadowOffsetY = 9 * SC; ctx.fillStyle = '#d9a090'; ctx.fill(path); ctx.restore();
        const pi = clamp((finP - i * .07) / .72, 0, 1);
        if (pi < 1) paintFinish(n, finFrom, path);
        if (pi > 0) {
          ctx.save();
          if (pi < 1) { const c = new Path2D(); c.arc(-n.hw * .3, 0, easeIO(pi) * (n.L + n.hw) * 1.05, 0, 7); ctx.clip(c); }
          paintFinish(n, fin, path);
          ctx.restore();
        }
        ctx.strokeStyle = 'rgba(40,10,20,.28)'; ctx.lineWidth = 1; ctx.stroke(path);
        items.forEach(it => { if (it.n === i) drawItem(it, n, it === sel); });
        ctx.restore();
      });
    }

    /* animation driver: draws only while something moves */
    let raf = 0, anim = null;
    const frame = now => {
      raf = 0;
      if (anim) {
        const p = clamp((now - anim.t0) / anim.D, 0, 1);
        anim.set(p);
        if (p >= 1) anim = null;
      }
      render();
      if (anim) raf = requestAnimationFrame(frame);
    };
    const draw = () => { dirty = true; blob = null; if (!raf) raf = requestAnimationFrame(frame); schedBlob(); };
    const animate = (D, set) => { anim = { t0: performance.now(), D: RM ? D * .45 : D, set }; draw(); };
    photo.onload = draw;

    /* geometry helpers */
    const toImg = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * IMW, (e.clientY - r.top) / r.height * IMH]; };
    const local = (n, x, y) => { const dx = x - n.cx, dy = y - n.cy; return [dx * n.cos + dy * n.sin, -dx * n.sin + dy * n.cos]; };
    const world = (n, u, v) => [n.cx + u * n.cos - v * n.sin, n.cy + u * n.sin + v * n.cos];
    const itemXY = it => { const n = NAILS[it.n]; return world(n, it.t * n.L, it.s * n.hw * w(it.t)); };
    const nailAt = (x, y) => {
      for (let i = NAILS.length - 1; i >= 0; i--) {
        const n = NAILS[i], [u, v] = local(n, x, y), t = u / n.L;
        if (t >= .04 && t <= .94) { const ww = n.hw * w(t); if (Math.abs(v) <= ww * .92) return { n: i, t: clamp(t, .08, .9), s: clamp(v / ww, -.78, .78) }; }
      }
      return null;
    };
    const itemAt = (x, y) => {
      for (let k = items.length - 1; k >= 0; k--) {
        const it = items[k], [ix, iy] = itemXY(it), R = NAILS[it.n].hw * SIZE[it.type] * 1.7;
        if (Math.hypot(x - ix, y - iy) <= Math.max(R * 1.4, 14)) return it;
      }
      return null;
    };

    const showTb = () => {
      if (!sel) { tb.hidden = true; return; }
      const [x, y] = itemXY(sel), r = cv.getBoundingClientRect(), k = r.width / IMW, R = NAILS[sel.n].hw * SIZE[sel.type] * 2.3;
      tb.style.left = (x * k) + 'px'; tb.style.top = ((y - R) * k) + 'px'; tb.hidden = false;
    };
    const select = it => { sel = it || null; if (sel) activeNail = sel.n; showTb(); draw(); };

    function add(type, quiet) {
      if (items.length >= 20) { say('Já tens 20 detalhes: é o máximo nesta mão.'); return null; }
      const n = activeNail;
      let best = null;
      for (let k = 0; k < 24; k++) {
        const t = .28 + rnd() * .5, s = (rnd() * 2 - 1) * .45;
        const c = { t, s }, ok = items.every(o => o.n !== n || Math.hypot((o.t - t) * 4, o.s - s) > .55);
        if (ok) { best = c; break; } best = best || c;
      }
      const it = { type, n, t: best.t, s: best.s, r: 0, id: ++uid };
      items.push(it);
      if (!quiet) { select(it); say(NAMES[type][2] + ' na ' + FING[n] + '. Arrasta para outra unha, se quiseres.'); }
      update(); draw();
      return it;
    }
    function del(it) { const i = items.indexOf(it); if (i < 0) return; items.splice(i, 1); select(null); say('Detalhe apagado.'); update(); }
    function rot(it) { it.r = (it.r + 30) % 360; showTb(); update(); draw(); }
    function dup(it) {
      const n = { ...it, id: ++uid, t: clamp(it.t + .1, .08, .9), s: clamp(it.s + (it.s > 0 ? -.3 : .3), -.78, .78) };
      items.push(n); select(n); say(NAMES[it.type][2] + ' duplicada.'); update();
    }

    /* pointer: items stick to the nails, they can jump from nail to nail */
    let drag = null;
    cv.addEventListener('pointerdown', e => {
      const [x, y] = toImg(e), it = itemAt(x, y);
      if (!it) { const hit = nailAt(x, y); if (hit) { activeNail = hit.n; say('Escolheste a ' + FING[hit.n] + ': os próximos detalhes vão para ela.'); } select(null); return; }
      e.preventDefault(); cv.setPointerCapture(e.pointerId);
      select(it); tb.hidden = true;
      drag = { it, out: false };
    });
    cv.addEventListener('pointermove', e => {
      if (!drag) { const [x, y] = toImg(e); cv.style.cursor = itemAt(x, y) ? 'grab' : nailAt(x, y) ? 'pointer' : 'default'; return; }
      const [x, y] = toImg(e), hit = nailAt(x, y);
      cv.style.cursor = 'grabbing';
      if (hit) { Object.assign(drag.it, hit); drag.out = false; draw(); } else drag.out = true;
    });
    const endDrag = () => {
      if (!drag) return;
      if (drag.out) say('Os detalhes ficam sempre dentro de uma unha.');
      activeNail = drag.it.n; drag = null; cv.style.cursor = ''; showTb(); update();
    };
    cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

    cv.addEventListener('keydown', e => {
      const k = e.key;
      if (k === 'n' || k === 'N') { e.preventDefault(); if (!items.length) { say('Ainda não há detalhes: junta um na paleta.'); return; } const i = (items.indexOf(sel) + 1) % items.length; select(items[i]); say(NAMES[sel.type][2] + ' na ' + FING[sel.n] + ' seleccionada.'); return; }
      if (!sel) return;
      let dx = 0, dy = 0;
      if (k === 'ArrowLeft') dx = -5; else if (k === 'ArrowRight') dx = 5; else if (k === 'ArrowUp') dy = -5; else if (k === 'ArrowDown') dy = 5;
      else if (k === 'r' || k === 'R') { e.preventDefault(); rot(sel); return; }
      else if (k === 'd' || k === 'D') { e.preventDefault(); dup(sel); return; }
      else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); del(sel); return; }
      else if (k === 'Escape') { select(null); return; }
      else return;
      e.preventDefault();
      const [x, y] = itemXY(sel), hit = nailAt(x + dx, y + dy);
      if (hit) { Object.assign(sel, hit); showTb(); draw(); update(); }
    });
    d.addEventListener('pointerdown', e => { if (sel && !e.target.closest('#hand-wrap')) select(null); });
    tb.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !sel) return; const a = b.dataset.a; if (a === 'rot') rot(sel); else if (a === 'dup') dup(sel); else if (a === 'del') del(sel); });
    addEventListener('resize', showTb);

    function setShape(s, quiet) {
      if (s === shape && shapeK === 1) return;
      const k0 = shapeK; shapeFrom = k0 < 1 ? shapeFrom : shape; shape = s; shapeK = 0;
      $$('[data-shape]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.shape === s)));
      tb.hidden = true;
      animate(650, p => { shapeK = p; if (p >= 1) { shapeFrom = shape; showTb(); } });
      if (!quiet) say('Forma: ' + SHN[s] + ', nas cinco unhas.');
      update();
    }
    function setFin(f, quiet) {
      if (f === fin && !quiet) return;
      finFrom = fin; fin = f; const F = FIN[f];
      $$('[data-fin]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.fin === f)));
      const apply = () => { st.style.setProperty('--st-bg', F.bg); };
      st.style.setProperty('--st-ink', F.ink); st.style.setProperty('--st-acc', F.acc); st.style.setProperty('--st-acc-ink', f === 'gold' ? '#241208' : '#fff');
      if (quiet) { finP = 1; finFrom = f; apply(); draw(); update(); return; }
      finP = 0; animate(1100, p => { finP = p; });
      if (RM) apply();
      else { const r = cv.getBoundingClientRect(), s = st.getBoundingClientRect(); wave(stWave, F.bg, r.left + r.width / 2 - s.left, r.top + r.height * .55 - s.top, apply); }
      say('Acabamento: ' + F.n + '. A página mudou de cor contigo.');
      update();
    }
    filCb.addEventListener('change', () => { fil = filCb.checked; draw(); update(); });

    const counts = () => { const c = { gem: 0, heart: 0, pearl: 0, strass: 0, leaf: 0 }; items.forEach(i => c[i.type]++); return c; };
    const pick = c => {
      if (c.leaf) return 'leaf';
      if (c.gem + c.strass >= 3) return 'gems';
      if (c.heart >= 2 && (fin === 'nude' || fin === 'franc')) return 'hearts';
      if (c.pearl >= 3) return 'pearls';
      if (fin === 'magenta') return fil ? 'magenta' : 'magentaPlain';
      return fin;
    };
    const message = () => {
      const c = counts();
      const parts = Object.keys(c).filter(k => c[k]).map(k => c[k] + ' ' + (c[k] === 1 ? NAMES[k][0] : NAMES[k][1]));
      const det = parts.length ? 'com ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' e ' + parts[parts.length - 1] : parts[0]) : 'sem detalhes por cima';
      return 'Olá Deisy! Montei a minha unha no teu site: forma ' + SHN[shape] + ', acabamento ' + FIN[fin].n + (fil ? ' com filigrana dourada' : '') + ', ' + det + '. Quero marcar. Quando tens vaga?';
    };
    function update() {
      msgT.textContent = message();
      cv.setAttribute('aria-label', 'Mão com cinco unhas ' + SHN[shape] + ', ' + FIN[fin].n + (items.length ? ', ' + items.length + ' detalhes' : '') + '. Tecla N escolhe um detalhe, setas movem, R roda, D duplica, Delete apaga.');
      const key = pick(counts());
      if (key !== photoKey) {
        photoKey = key; const [src, cap, alt] = PH[key];
        resImg.classList.add('swap');
        setTimeout(() => { resImg.src = src; resImg.alt = alt; resCap.textContent = cap; resImg.classList.remove('swap'); }, RM ? 0 : 220);
      }
    }

    $$('[data-shape]').forEach(b => b.addEventListener('click', () => setShape(b.dataset.shape)));
    $$('[data-fin]').forEach(b => b.addEventListener('click', () => setFin(b.dataset.fin)));
    $$('.pa').forEach(b => b.addEventListener('click', () => add(b.dataset.it)));
    $('#clear').addEventListener('click', () => { items.length = 0; select(null); say('Detalhes limpos. As cinco unhas estão prontas para recomeçar.'); update(); });
    $$('[role="radiogroup"]').forEach(gr => gr.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
      const bs = $$('[role="radio"]', gr), i = bs.indexOf(d.activeElement); if (i < 0) return;
      e.preventDefault();
      const n = bs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length];
      n.focus(); n.click();
    }));

    /* the picture that goes to WhatsApp: the hand + the message, one image */
    const wrapText = (c, text, maxW) => {
      const words = text.split(' '), lines = []; let line = '';
      words.forEach(wd => { const t = line ? line + ' ' + wd : wd; if (c.measureText(t).width > maxW && line) { lines.push(line); line = wd; } else line = t; });
      if (line) lines.push(line); return lines;
    };
    const makeBlob = () => new Promise(res => {
      const was = sel; sel = null; render();
      const W = 1080, H = 1400, o = d.createElement('canvas'); o.width = W; o.height = H;
      const c = o.getContext('2d');
      c.fillStyle = FIN[fin].bg; c.fillRect(0, 0, W, H);
      const ih = W * cv.height / cv.width; c.drawImage(cv, 0, 0, W, ih);
      c.fillStyle = FIN[fin].ink;
      c.font = 'italic 500 46px "Bodoni Moda", Georgia, serif'; c.fillText('Deisymira', 56, ih + 78);
      c.font = '600 18px "Instrument Sans", Arial, sans-serif'; c.globalAlpha = .7; c.fillText('N A I L S   ·   A   M I N H A   U N H A', 300, ih + 74); c.globalAlpha = 1;
      c.font = '400 27px "Instrument Sans", Arial, sans-serif';
      wrapText(c, message(), W - 112).slice(0, 6).forEach((l, i) => c.fillText(l, 56, ih + 132 + i * 38));
      sel = was; render();
      o.toBlob(b => res(b), 'image/png');
    });
    let blobTimer = 0;
    function schedBlob() { clearTimeout(blobTimer); blobTimer = setTimeout(() => { if (anim) return schedBlob(); const v = ++blobT; makeBlob().then(b => { if (v === blobT) blob = b; }); }, 600); }
    const getBlob = () => blob ? Promise.resolve(blob) : makeBlob();

    let toastT = 0;
    const toast = t => { toastEl.textContent = t; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 7000); };
    const saveFile = b => { const a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'a-minha-unha-deisymira.png'; d.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

    $('#send').addEventListener('click', async () => {
      const text = message();
      const coarse = matchMedia('(pointer: coarse)').matches;
      if (coarse && navigator.canShare && blob) {
        const file = new File([blob], 'a-minha-unha-deisymira.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], text }); say('Escolheste para onde enviar. No WhatsApp, abre a minha conversa e envia.'); return; }
          catch (err) { if (err && err.name === 'AbortError') return; }
        }
      }
      let copied = false;
      try {
        if (navigator.clipboard && window.ClipboardItem && window.isSecureContext) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': getBlob() })]);
          copied = true;
        }
      } catch (err) { copied = false; }
      window.open(WA, '_blank', 'noopener');
      if (copied) toast('A foto da tua unha, já com a mensagem, está copiada. Na minha conversa carrega ' + (mac ? 'Cmd+V' : 'Ctrl+V') + ' e envia.');
      else { getBlob().then(saveFile); toast('Guardei a foto da tua unha nas transferências. Na minha conversa, anexa-a e envia.'); }
    });

    /* start: cromado magenta stiletto, a stone and two pearls on nail 4 */
    setShape('stiletto', true); shapeK = 1;
    setFin('magenta', true);
    [['gem', .46, 0], ['pearl', .64, -.38], ['pearl', .64, .38]].forEach(([type, t, s]) => items.push({ type, n: 3, t, s, r: 0, id: ++uid }));
    update(); draw();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(schedBlob);
  }
})();
