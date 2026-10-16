// assets/js/main.js — chargé avec defer. Amélioration progressive : sans ce script, tout est visible.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  if (!hasIO) return;

  // Repère de navigation : carré signal devant la rubrique courante (visuel uniquement).
  var links = {};
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if (Object.keys(links).length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].classList.toggle('is-current', id === e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  // Animations d'apparition : jamais sous prefers-reduced-motion.
  if (reduce) return;
  document.documentElement.classList.add('js');
  // Le H2 masqué par clip-path n'est pas observé lui-même (Chromium tient compte de son
  // propre clip-path) : on observe son conteneur et on révèle le H2 quand celui-ci entre.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      (e.target._reveal || [e.target]).forEach(function (el) { el.classList.add('is-in'); });
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -20% 0px' });
  document.querySelectorAll('section h2').forEach(function (h) {
    var box = h.parentElement;
    (box._reveal = box._reveal || []).push(h);
    io.observe(box);
  });
  document.querySelectorAll('.trame, .index').forEach(function (el) { io.observe(el); });
})();
