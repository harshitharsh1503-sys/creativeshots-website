/* CreativeShots motion system — graceful fallback, accessible and lightweight */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('.nav, .pf-nav');
  const onScroll = () => {
    if (nav && nav.classList.contains('nav')) nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const targets = document.querySelectorAll(
    '.intro-strip > div, .section-head, .service-grid article, .project, .automation, .about-grid, .process-list > div, .contact, .pf-category, .pf-sample, .article-hero, .article-body section, .insight-card'
  );
  // Content is visible in CSS by default. Motion only adds a subtle entrance.
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('cs-visible'));
    return;
  }

  targets.forEach((el, i) => {
    el.setAttribute('data-cs-reveal', '');
    el.style.setProperty('--reveal-delay', `${(i % 4) * 55}ms`);
  });

  let revealed = false;
  const revealAll = () => {
    if (revealed) return;
    revealed = true;
    targets.forEach(el => el.classList.add('cs-visible'));
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('cs-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px 80px 0px' });
  targets.forEach(el => observer.observe(el));
  // Safety net for browser extensions, throttled tabs or interrupted observers.
  window.setTimeout(revealAll, 1800);

  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.project, .pf-category').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${((e.clientX-r.left)/r.width)*100}%`);
        card.style.setProperty('--spot-y', `${((e.clientY-r.top)/r.height)*100}%`);
      }, { passive: true });
    });
  }
})();
