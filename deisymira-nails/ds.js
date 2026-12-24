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

  /* =================== studio: one 2D nail (v3), single send button + wave (v4) =================== */
  function studio(wave) {
  /* ============ studio: monta a tua unha ============ */
  const st = $('#estudio'), svg = $('#nail'), fill = $('#nail-fill'), clipP = $('#nail-clip-p'), edge = $('#nail-edge');
  const tip = $('#franc-tip'), filG = $('#filigree'), shine = $('#shine'), itemsG = $('#items');
  const tb = $('#tb'), stageEl = $('#st-stage'), out = $('#st-out'), filCb = $('#filig');
  const stWave = $('#st-wave'), toastEl = $('#toast');
  const resImg = $('#res-img'), resCap = $('#res-cap'), msgT = $('#msg-t');
  const NS = 'http://www.w3.org/2000/svg';

  const SH = {
    stiletto: 'M58 360 C58 250 74 120 100 18 L100 18 C126 120 142 250 142 360 Q100 392 58 360 Z',
    coffin: 'M58 360 C56 260 64 140 76 40 L124 40 C136 140 144 260 142 360 Q100 392 58 360 Z',
    almond: 'M58 360 C56 230 70 46 97 40 L103 40 C130 46 144 230 142 360 Q100 392 58 360 Z'
  };
  const SHN = { stiletto: 'stiletto', coffin: 'coffin', almond: 'amêndoa' };
  const FIN = {
    nude: { fill: 'url(#g-nude)', tip: 0, fil: false, shine: false, bg: '#efe2d8', ink: '#2b1810', acc: '#9a4a2e', n: 'nude' },
    franc: { fill: 'url(#g-franc)', tip: 1, fil: false, shine: false, bg: '#f2d9dc', ink: '#3a0d1c', acc: '#a3146f', n: 'francesinha rosa com glitter' },
    magenta: { fill: 'url(#g-magenta)', tip: 0, fil: true, shine: true, bg: '#2a0f22', ink: '#f6dbe9', acc: '#e05cb0', n: 'cromado magenta' },
    gold: { fill: 'url(#g-gold)', tip: 0, fil: false, shine: true, bg: '#2b1a12', ink: '#f3e1cf', acc: '#d9a66b', n: 'rosé com cromado dourado' },
    holo: { fill: 'url(#g-holo)', tip: 0, fil: false, shine: true, bg: '#dcd8ee', ink: '#221a3a', acc: '#6b4fb8', n: 'holográfico lilás' }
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
  let shape = 'stiletto', fin = 'magenta', fil = true, sel = null, uid = 0, photo = '';
  const items = [];
  const say = t => { out.textContent = t; };

  const inside = (x, y) => {
    try { return fill.isPointInFill(new DOMPoint(x, y)); }
    catch (e) { return x > 62 && x < 138 && y > 40 && y < 365; }
  };
  const spot = () => {
    for (let k = 0; k < 60; k++) { const x = 68 + Math.random() * 64, y = 110 + Math.random() * 220; if (inside(x, y)) return [x, y]; }
    return [100, 250];
  };
  const place = it => it.g.setAttribute('transform', 'translate(' + it.x.toFixed(1) + ' ' + it.y.toFixed(1) + ') rotate(' + it.r + ') scale(.78)');
  const clampIn = it => {
    let k = 0;
    while (!inside(it.x, it.y) && k++ < 40) { it.x += (100 - it.x) * .12; it.y += (250 - it.y) * .12; }
    place(it);
  };
  const svgPt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };

  const hideTb = () => { tb.hidden = true; };
  const showTb = it => {
    const r = it.g.getBoundingClientRect(), s = stageEl.getBoundingClientRect();
    tb.style.left = (r.left + r.width / 2 - s.left) + 'px';
    tb.style.top = (r.top - s.top) + 'px';
    tb.hidden = false;
  };
  const select = it => {
    items.forEach(x => x.g.classList.toggle('sel', x === it));
    sel = it || null;
    if (sel) showTb(sel); else hideTb();
  };

  function add(type, x, y, r = 0, quiet) {
    if (items.length >= 14) { say('Já tens 14 detalhes: é o máximo nesta unha.'); return null; }
    if (x == null || !inside(x, y)) [x, y] = spot();
    const g = d.createElementNS(NS, 'g');
    g.setAttribute('class', 'it' + (RM ? '' : ' pop'));
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', NAMES[type][2] + '. Arrasta, ou usa as setas para mover, R para rodar, D para duplicar, Delete para apagar.');
    const u = d.createElementNS(NS, 'use');
    u.setAttribute('href', '#sym-' + type);
    [['x', -16], ['y', -16], ['width', 32], ['height', 32]].forEach(([a, v]) => u.setAttribute(a, v));
    g.appendChild(u);
    const it = { type, x, y, r, g, id: ++uid };
    place(it); itemsG.appendChild(g); items.push(it); bind(it);
    if (!quiet) { select(it); say(NAMES[type][2] + ' junta à unha. Arrasta para onde quiseres.'); }
    update();
    return it;
  }
  function del(it) {
    const i = items.indexOf(it); if (i < 0) return;
    items.splice(i, 1); it.g.remove(); select(null); say('Detalhe apagado.'); update();
  }
  function rot(it) { it.r = (it.r + 30) % 360; place(it); showTb(it); update(); }
  function dup(it) {
    const nx = it.x + 12, ny = it.y + 14;
    const n = add(it.type, inside(nx, ny) ? nx : null, ny, it.r);
    if (n) n.g.focus({ preventScroll: true });
  }
  function bind(it) {
    const g = it.g;
    g.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      select(it); hideTb();
      const p = svgPt(e), ox = it.x - p.x, oy = it.y - p.y, sx = it.x, sy = it.y;
      g.setPointerCapture(e.pointerId);
      const mv = ev => { const q = svgPt(ev); it.x = q.x + ox; it.y = q.y + oy; place(it); };
      const up = () => {
        g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
        if (!inside(it.x, it.y)) { it.x = sx; it.y = sy; place(it); say('Tem de ficar dentro da unha: voltou ao sítio.'); }
        showTb(it); update();
      };
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    });
    g.addEventListener('focus', () => select(it));
    g.addEventListener('keydown', e => {
      const k = e.key; let dx = 0, dy = 0;
      if (k === 'ArrowLeft') dx = -4; else if (k === 'ArrowRight') dx = 4; else if (k === 'ArrowUp') dy = -4; else if (k === 'ArrowDown') dy = 4;
      else if (k === 'r' || k === 'R') { e.preventDefault(); rot(it); return; }
      else if (k === 'd' || k === 'D') { e.preventDefault(); dup(it); return; }
      else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); del(it); return; }
      else if (k === 'Escape') { select(null); return; }
      else return;
      e.preventDefault();
      if (inside(it.x + dx, it.y + dy)) { it.x += dx; it.y += dy; place(it); showTb(it); }
    });
  }
  svg.addEventListener('pointerdown', e => { if (!e.target.closest('.it')) select(null); });
  tb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !sel) return;
    const a = b.dataset.a;
    if (a === 'rot') rot(sel); else if (a === 'dup') dup(sel); else if (a === 'del') del(sel);
  });

  function setShape(s, quiet) {
    shape = s;
    const p = SH[s];
    [fill, clipP, edge].forEach(el => { el.setAttribute('d', p); el.style.d = 'path("' + p + '")'; });
    $$('[data-shape]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.shape === s)));
    select(null);
    setTimeout(() => items.forEach(clampIn), RM ? 0 : 760);
    if (!quiet) say('Forma: ' + SHN[s] + '.');
    update();
  }
  function setFil(on) { fil = on; filCb.checked = on; filG.style.opacity = on ? 1 : 0; }
  function setFin(f, quiet) {
    fin = f; const F = FIN[f];
    select(null);
    fill.setAttribute('fill', F.fill);
    tip.style.opacity = F.tip;
    setFil(F.fil);
    shine.style.opacity = F.shine ? 1 : 0;
    shine.classList.toggle('run', F.shine && !RM);
    const apply = () => st.style.setProperty('--st-bg', F.bg);
    st.style.setProperty('--st-ink', F.ink); st.style.setProperty('--st-acc', F.acc); st.style.setProperty('--st-acc-ink', f === 'gold' ? '#241208' : '#fff');
    if (quiet || RM) apply();
    else { const r = svg.getBoundingClientRect(), s = st.getBoundingClientRect(); wave(stWave, F.bg, r.left + r.width / 2 - s.left, r.top + r.height / 2 - s.top, apply); }
    $$('[data-fin]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.fin === f)));
    if (!quiet) say('Acabamento: ' + F.n + '. A página mudou de cor contigo.');
    update();
  }
  filCb.addEventListener('change', () => { setFil(filCb.checked); update(); });

  const counts = () => { const c = { gem: 0, heart: 0, pearl: 0, strass: 0, leaf: 0 }; items.forEach(i => c[i.type]++); return c; };
  const pick = c => {
    if (c.leaf) return 'leaf';
    if (c.gem + c.strass >= 3) return 'gems';
    if (c.heart >= 2 && (fin === 'nude' || fin === 'franc')) return 'hearts';
    if (c.pearl >= 3) return 'pearls';
    if (fin === 'magenta') return fil ? 'magenta' : 'magentaPlain';
    return fin;
  };
  function update() {
    const c = counts();
    const parts = Object.keys(c).filter(k => c[k]).map(k => c[k] + ' ' + (c[k] === 1 ? NAMES[k][0] : NAMES[k][1]));
    const det = parts.length ? 'com ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' e ' + parts[parts.length - 1] : parts[0]) : 'sem detalhes por cima';
    msgT.textContent = 'Olá Deisy! Montei a minha unha no teu site: forma ' + SHN[shape] + ', acabamento ' + FIN[fin].n + (fil ? ' com filigrana dourada' : '') + ', ' + det + '. Quero marcar. Quando tens vaga?';
    schedBlob();
    const key = pick(c);
    if (key !== photo) {
      photo = key; const [src, cap, alt] = PH[key];
      resImg.classList.add('swap');
      setTimeout(() => { resImg.src = src; resImg.alt = alt; resCap.textContent = cap; resImg.classList.remove('swap'); }, RM ? 0 : 220);
    }
  }

  $$('[data-shape]').forEach(b => b.addEventListener('click', () => setShape(b.dataset.shape)));
  $$('[data-fin]').forEach(b => b.addEventListener('click', () => setFin(b.dataset.fin)));
  $$('.pa').forEach(b => b.addEventListener('click', () => add(b.dataset.it)));
  $('#clear').addEventListener('click', () => { items.slice().forEach(it => it.g.remove()); items.length = 0; select(null); say('Detalhes limpos. A unha está pronta para recomeçar.'); update(); });

  $$('[role="radiogroup"]').forEach(gr => gr.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
    const bs = $$('[role="radio"]', gr), i = bs.indexOf(d.activeElement); if (i < 0) return;
    e.preventDefault();
    const n = bs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length];
    n.focus(); n.click();
  }));

  /* the picture that goes to WhatsApp: the 2D nail + the message, one image */
  const wrapText = (c, text, maxW) => {
    const words = text.split(' '), lines = []; let line = '';
    words.forEach(wd => { const t = line ? line + ' ' + wd : wd; if (c.measureText(t).width > maxW && line) { lines.push(line); line = wd; } else line = t; });
    if (line) lines.push(line); return lines;
  };
  const makeBlob = () => new Promise(res => {
    const c = svg.cloneNode(true);
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', '600'); c.setAttribute('height', '1320');
    c.querySelectorAll('.sel').forEach(e => e.classList.remove('sel'));
    c.querySelectorAll('[style]').forEach(e => e.style.removeProperty('d'));
    const im = new Image();
    im.onload = () => {
      const W = 1080, H = 1400, o = d.createElement('canvas'); o.width = W; o.height = H;
      const x = o.getContext('2d'), F = FIN[fin];
      x.fillStyle = F.bg; x.fillRect(0, 0, W, H);
      x.strokeStyle = 'rgba(255,255,255,.07)'; x.lineWidth = 2;
      for (let r = 70; r < 900; r += 64) { x.beginPath(); x.arc(W / 2, 500, r, 0, 7); x.stroke(); }
      const nh = 960, nw = nh * 200 / 440;
      x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 40; x.shadowOffsetY = 20; x.drawImage(im, (W - nw) / 2, 20, nw, nh); x.restore();
      x.fillStyle = F.ink;
      x.font = 'italic 500 46px "Bodoni Moda", Georgia, serif'; x.fillText('Deisymira', 56, 1066);
      x.font = '600 18px "Instrument Sans", Arial, sans-serif'; x.globalAlpha = .7; x.fillText('N A I L S   ·   A   M I N H A   U N H A', 300, 1062); x.globalAlpha = 1;
      x.font = '400 27px "Instrument Sans", Arial, sans-serif';
      wrapText(x, msgT.textContent, W - 112).slice(0, 7).forEach((l, i) => x.fillText(l, 56, 1120 + i * 38));
      o.toBlob(b => res(b), 'image/png');
    };
    im.onerror = () => res(null);
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
  });
  let blob = null, blobT = 0, blobTimer = 0;
  function schedBlob() { blob = null; clearTimeout(blobTimer); blobTimer = setTimeout(() => { const v = ++blobT; makeBlob().then(b => { if (v === blobT) blob = b; }); }, 700); }
  const getBlob = () => blob ? Promise.resolve(blob) : makeBlob();
  let toastT = 0;
  const toast = t => { toastEl.textContent = t; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 7000); };
  const saveFile = b => { if (!b) return; const a = d.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'a-minha-unha-deisymira.png'; d.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const WA = 'https://wa.me/message/NMQRQLTUN3BTO1';
  $('#send').addEventListener('click', async () => {
    const text = msgT.textContent;
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && blob) {
      const file = new File([blob], 'a-minha-unha-deisymira.png', { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], text }); say('No WhatsApp, abre a minha conversa e envia.'); return; }
        catch (err) { if (err && err.name === 'AbortError') return; }
      }
    }
    let copied = false;
    try {
      if (navigator.clipboard && window.ClipboardItem && window.isSecureContext) { await navigator.clipboard.write([new ClipboardItem({ 'image/png': getBlob() })]); copied = true; }
    } catch (err) { copied = false; }
    window.open(WA, '_blank', 'noopener');
    if (copied) toast('A imagem da tua unha, já com a mensagem, está copiada. Na minha conversa carrega ' + (mac ? 'Cmd+V' : 'Ctrl+V') + ' e envia.');
    else { getBlob().then(saveFile); toast('Guardei a imagem da tua unha nas transferências. Na minha conversa, anexa-a e envia.'); }
  });
  addEventListener('resize', () => { if (sel) showTb(sel); });

  setShape('stiletto', true);
  setFin('magenta', true);
  add('gem', 100, 236, 0, true);
  add('pearl', 90, 292, 0, true);
  add('pearl', 110, 292, 0, true);
  select(null);
  }
})();
