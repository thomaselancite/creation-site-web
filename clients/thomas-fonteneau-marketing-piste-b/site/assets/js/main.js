// main.js – variante B « Grand oral ». Amélioration progressive : sans ce script, tout reste visible.
(() => {
  const root = document.documentElement;

  // 1. Barre de progression : repli si scroll() n'est pas géré
  const bar = document.querySelector('.progress__bar');
  if (bar && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
    root.classList.add('js-progress');
    let ticking = false;
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Pages classiques : rien d'autre à faire
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (!slides.length) return;
  window.__deckReady = true;

  if ('IntersectionObserver' in window) {
    // 2. Entrées : une fois par chargement, dès que la diapo atteint 80 % de la hauteur d'écran
    const shown = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-shown'); shown.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -20% 0px' });

    // 3. Diapo courante : celle qui coupe la ligne médiane (repli des transitions)
    const current = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-current', e.isIntersecting));
    }, { rootMargin: '-50% 0px -50% 0px' });

    slides.forEach((s) => { shown.observe(s); current.observe(s); });
  }

  // 4. Sécurité clavier : un élément qui reçoit le focus est visible immédiatement
  //    (les animations d'entrée de sa diapo sont menées à leur état final, sans attendre)
  document.addEventListener('focusin', (ev) => {
    const s = ev.target.closest && ev.target.closest('.slide');
    if (!s) return;
    s.classList.add('is-shown', 'is-current');
    if (s.getAnimations) {
      s.getAnimations({ subtree: true }).forEach((a) => {
        if (a.timeline !== document.timeline) return; // les transitions liées au défilement suivent le scroll
        try { a.finish(); } catch (e) { /* animation non terminable : ignorée */ }
      });
    }
  });

  // 5. Garde-fou : une diapo plus haute que l'écran perd son arrêt forcé (.is-libre),
  //    les autres gardent l'aimantation stricte ; rien n'est coupé.
  const fit = () => {
    slides.forEach((s) => s.classList.toggle('is-libre', s.offsetHeight > window.innerHeight + 2));
  };
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 150); });
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
