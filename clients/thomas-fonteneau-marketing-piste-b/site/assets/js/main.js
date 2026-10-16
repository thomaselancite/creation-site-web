// Piste B – Mosaïque : apparition des tuiles et compteur ROAS (amélioration progressive)
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var groups = document.querySelectorAll('.mosaic');
  Array.prototype.forEach.call(groups, function (g) {
    var tiles = g.querySelectorAll('.tile');
    Array.prototype.forEach.call(tiles, function (t, i) {
      t.style.setProperty('--delay', (Math.min(i, 3) * 50) + 'ms');
    });
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('is-in'); io.unobserve(el);
      el.addEventListener('transitionend', function () { el.style.removeProperty('--delay'); }, { once: true });
      var n = el.querySelector('[data-count]');
      if (n) {
        var end = parseInt(n.getAttribute('data-count'), 10), t0 = null;
        var step = function (t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / 350, 1);
          n.textContent = String(Math.round(end * p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.tile').forEach(function (t) { io.observe(t); });
})();
