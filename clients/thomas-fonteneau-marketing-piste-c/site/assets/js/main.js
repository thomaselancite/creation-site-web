// assets/js/main.js — chargé avec defer, sans dépendance.
// Amélioration progressive : sans ce script, tout reste visible et utilisable.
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
    // 2. Entrées : une fois par chargement, dès que 20 % du bas de l'écran est atteint
    const shown = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-shown'); shown.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -20% 0px' });

    // 3. Diapo courante : celle qui coupe la ligne médiane de l'écran (repli des transitions)
    const current = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-current', e.isIntersecting));
    }, { rootMargin: '-50% 0px -50% 0px' });

    slides.forEach((s) => { shown.observe(s); current.observe(s); });
  }

  // 4. Sécurité clavier : un élément qui reçoit le focus est visible immédiatement.
  //    Les animations d'entrée de la diapo sont terminées sur-le-champ (pas relancées).
  //    Les animations liées au défilement (timeline ≠ document) ne sont pas touchées.
  document.addEventListener('focusin', (ev) => {
    const s = ev.target.closest && ev.target.closest('.slide');
    if (!s) return;
    s.classList.add('is-shown', 'is-current');
    if (s.getAnimations) {
      s.getAnimations({ subtree: true }).forEach((a) => {
        if (a.timeline === document.timeline) { try { a.finish(); } catch (e) { /* durée infinie : ignorée */ } }
      });
    }
  });

  // 5. Garde-fou : une diapo qui dépasse l'écran reçoit un 2e point d'aimantation
  //    (son bas aligné sur le bas de l'écran) : rien de coupé, les autres diapos restent
  //    en aimantation stricte. Au-delà de deux écrans de haut, aimantation souple partout.
  slides.forEach((s) => {
    const fin = document.createElement('span');
    fin.className = 'slide__fin';
    fin.setAttribute('aria-hidden', 'true');
    s.appendChild(fin);
  });
  const fit = () => {
    const h = window.innerHeight;
    let libre = false;
    slides.forEach((s) => {
      const over = s.offsetHeight > h + 2;
      s.classList.toggle('slide--haute', over);
      if (s.offsetHeight > 2 * h) libre = true;
    });
    root.classList.toggle('deck-libre', libre);
  };
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); else fit();
})();
