(() => {
  'use strict';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* Preloader: JS hides it as soon as fonts + first paint are ready (usually
     faster than the 1.3s CSS fallback timer in style.css, which still fires
     on its own if this script errors or never runs). */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hide = () => preloader.classList.add('is-done');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(hide, 180));
    else setTimeout(hide, 180);
    setTimeout(hide, 1200);
  }

  /* Hero headline: split into words only (never letters — words stay
     readable to assistive tech and to any script that reads textContent,
     since each word's text stays intact inside its span). Skipped entirely
     under reduced motion: the words stay as plain inline text with no
     wrapper spans. */
  const titleEl = document.querySelector('[data-split]');
  if (titleEl && !reduceMotion.matches) {
    const text = titleEl.textContent.trim();
    titleEl.innerHTML = text.split(' ').map(w => `<span class="word"><span>${w}</span></span>`).join(' ');
  }

  const revealHero = () => {
    titleEl?.classList.add('is-revealed');
    document.querySelectorAll('[data-reveal-line]').forEach(el => el.classList.add('is-revealed'));
  };
  if (reduceMotion.matches) revealHero();
  else setTimeout(revealHero, preloader ? 420 : 80);

  /* Magnetic CTA: nudges toward the cursor within a small radius, snaps back
     on leave. Mouse-only (pointer:fine) and skipped under reduced motion. */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduceMotion.matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.3;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    /* Service card tilt: small rotation following the cursor, reset on leave. */
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* Scroll progress bar. */
  const progress = document.querySelector('.progress');
  const onScroll = () => {
    if (!progress) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hero parallax: plain scroll-progress readers on two unpinned layers
     (decorative numeral + photo frame) — GSAP ScrollTrigger with no `pin`
     option, same invariant as the gallery: exactly one pinned element on
     this page (#galeria), everything else just reads progress. Falls back
     to a passive scroll listener if GSAP hasn't loaded (e.g. CDN blocked),
     and is skipped entirely under reduced motion. */
  if (!reduceMotion.matches) {
    const layers = [...document.querySelectorAll('[data-parallax]')];
    if (layers.length) {
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        layers.forEach(layer => {
          const strength = parseFloat(layer.dataset.parallax) || 0.2;
          gsap.to(layer, {
            y: () => -innerHeight * strength,
            ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
          });
        });
      } else {
        const applyFallbackParallax = () => {
          const hero = document.querySelector('.hero');
          if (!hero) return;
          const rect = hero.getBoundingClientRect();
          const progressRatio = Math.min(Math.max(-rect.top / (rect.height || 1), 0), 1);
          layers.forEach(layer => {
            const strength = parseFloat(layer.dataset.parallax) || 0.2;
            layer.style.transform = `translateY(${-innerHeight * strength * progressRatio}px)`;
          });
        };
        addEventListener('scroll', applyFallbackParallax, { passive: true });
        applyFallbackParallax();
      }
    }
  }
})();

/* galeria de prova recente */
(() => {
  const wall = document.querySelector('.pw-wall'); if (!wall) return;
  const lb = document.getElementById('pw-lb'), img = document.getElementById('pw-lb-img'), cap = document.getElementById('pw-lb-cap'), cta = document.getElementById('pw-lb-cta');
  const extra = [...wall.querySelectorAll('.pw-item.is-more')], more = document.querySelector('.pw-more');
  extra.forEach(b => b.hidden = true);
  if (more) more.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') === 'true';
    extra.forEach(b => b.hidden = open);
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? 'Ver mais ' + extra.length + ' trabalhos' : 'Mostrar menos';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  wall.addEventListener('click', e => {
    const b = e.target.closest('.pw-item'); if (!b || !lb.showModal) return;
    const im = b.querySelector('img');
    img.src = im.src; img.alt = im.alt;
    cap.textContent = 'Trabalho publicado a ' + b.dataset.date + '.';
    cta.href = 'https://wa.me/258879447705?text=' + encodeURIComponent('Olá, vi no site o trabalho de ' + b.dataset.date + ' e quero um look assim.');
    lb.showModal();
  });
  document.getElementById('pw-lb-x').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
