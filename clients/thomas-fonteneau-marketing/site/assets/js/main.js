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
    // 2. Entrées : une fois par chargement
    const shown = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-shown'); shown.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -20% 0px' });

    // 3. Diapo courante : celle qui coupe la ligne médiane de l'écran
    const current = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-current', e.isIntersecting));
      libre();
    }, { rootMargin: '-50% 0px -50% 0px' });

    slides.forEach((s) => { shown.observe(s); current.observe(s); });
  }

  // 4. Sécurité clavier : un élément qui reçoit le focus est visible tout de suite
  //    (les entrées de la diapo sont terminées sur-le-champ ; les animations liées au défilement ne sont pas touchées)
  document.addEventListener('focusin', (ev) => {
    const s = ev.target.closest && ev.target.closest('.slide');
    if (!s) return;
    s.classList.add('is-shown', 'is-current');
    if (s.getAnimations) {
      s.getAnimations({ subtree: true }).forEach((a) => {
        if (a.timeline === document.timeline) { try { a.finish(); } catch (e) { /* animation infinie : ignorée */ } }
      });
    }
  });

  // 5. Garde-fou : une diapo plus haute que l'écran est marquée « is-libre » ;
  //    l'aimantation devient souple tant que cette diapo est la diapo courante (rien de coupé)
  function libre() {
    const io = 'IntersectionObserver' in window;
    root.classList.toggle('deck-libre', slides.some((s) => s.classList.contains('is-libre') && (!io || s.classList.contains('is-current'))));
  }
  const fit = () => {
    slides.forEach((s) => s.classList.toggle('is-libre', s.offsetHeight > window.innerHeight + 2));
    libre();
  };
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); else fit();
})();
