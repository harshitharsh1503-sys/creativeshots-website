/* CreativeShots motion system — no dependency, respects reduced motion */
(()=> {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav=document.querySelector('.nav');
  const onScroll=()=>{if(nav)nav.classList.toggle('is-scrolled',window.scrollY>24)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(reduce){document.querySelectorAll('[data-cs-reveal]').forEach(el=>el.classList.add('cs-visible'));return;}
  const revealTargets=document.querySelectorAll('.intro-strip,.section-head,.service-grid article,.project,.automation,.about-grid,.process-list>div,.contact,.pf-category,.pf-sample,.article-hero,.article-body section,.insight-card');
  revealTargets.forEach((el,i)=>{el.setAttribute('data-cs-reveal','');el.style.setProperty('--reveal-delay',`${(i%4)*75}ms`)});
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('cs-visible');io.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(el=>io.observe(el));
  }else revealTargets.forEach(el=>el.classList.add('cs-visible'));
  if(window.matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.project,.pf-category').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        card.style.setProperty('--spot-x',`${(x+.5)*100}%`);
        card.style.setProperty('--spot-y',`${(y+.5)*100}%`);
      },{passive:true});
    });
  }
})();