/* Transparent-over-hero nav needs a solid state past the hero: this site's
   own small addition (app.js stays verbatim/shared across the batch, so this
   site-specific behavior lives in its own tiny file instead of editing it). */
(() => {
  'use strict';
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('solid', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
