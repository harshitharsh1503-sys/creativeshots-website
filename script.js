/* CreativeShots interactions — works even when the animation CDN is unavailable */
(() => {
  const loader = document.querySelector('.loader');
  const bar = document.querySelector('.loader-bar span');
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const progress = document.querySelector('.scroll-progress span');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.style.display === 'flex';
      mobileMenu.style.display = open ? 'none' : 'flex';
      menuBtn.textContent = open ? '☰' : '×';
      menuBtn.setAttribute('aria-expanded', String(!open));
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.style.display = 'none';
      menuBtn.textContent = '☰';
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const gsapReady = window.gsap && window.ScrollTrigger;
  if (gsapReady && !reduced) {
    try {
      gsap.registerPlugin(ScrollTrigger);
      if (bar) gsap.to(bar, { width: '100%', duration: .75, ease: 'power2.inOut' });
      if (loader) gsap.to(loader, { autoAlpha: 0, duration: .45, delay: .75, ease: 'power2.out' });
      gsap.from('.hero-kicker', { y: 16, opacity: 0, duration: .65, delay: .85, ease: 'power3.out' });
      gsap.from('.hero h1', { y: 34, opacity: 0, duration: .85, delay: .85, ease: 'power3.out' });
      gsap.from('.hero-copy p,.hero-actions', { y: 16, opacity: 0, duration: .6, delay: 1.05, stagger: .1, ease: 'power3.out' });
      gsap.to('.hero-orb', { yPercent: -7, rotation: 4, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.utils.toArray('.service-grid article,.process-list>div').forEach(el => {
        gsap.from(el, { y: 22, opacity: .65, duration: .65, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
    } catch (e) {
      if (loader) loader.style.display = 'none';
    }
  } else if (loader) {
    loader.style.display = 'none';
  }

  if (window.matchMedia('(pointer:fine)').matches && !reduced && window.gsap) {
    document.querySelectorAll('.service-grid article').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width-.5;
        const y = (e.clientY-r.top)/r.height-.5;
        gsap.to(card, { rotationY:x*1.2, rotationX:-y*1.2, duration:.35, ease:'power2.out', overwrite:true });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotationY:0, rotationX:0, duration:.5, ease:'power2.out' }));
    });
  }
})();
