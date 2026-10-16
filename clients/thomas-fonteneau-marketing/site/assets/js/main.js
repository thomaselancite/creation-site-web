// assets/js/main.js — chargé avec defer. Amélioration progressive : sans ce script, rien n'est masqué.
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;

  // Repère plein dans la marge pour la section visible (décoratif, aria-hidden).
  var sections = document.querySelectorAll('.section');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('is-current', e.isIntersecting); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // révélations et tracé supprimés : tout reste visible
  root.classList.add('js');

  // Décalage de 60 ms entre éléments frères, plafonné à 3 éléments.
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    var i = 0, prev = el.previousElementSibling;
    while (prev) { if (prev.hasAttribute('data-reveal')) i++; prev = prev.previousElementSibling; }
    if (i > 0) el.style.transitionDelay = (Math.min(i, 3) * 60) + 'ms';
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal], .fil').forEach(function (el) { io.observe(el); });
})();
