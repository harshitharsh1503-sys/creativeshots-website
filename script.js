gsap.registerPlugin(ScrollTrigger);

const loader = document.querySelector(".loader");
const bar = document.querySelector(".loader-bar span");
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const progress = document.querySelector(".scroll-progress span");

gsap.to(bar,{width:"100%",duration:.85,ease:"power2.inOut"});
gsap.to(loader,{autoAlpha:0,duration:.65,delay:.95,ease:"power2.inOut"});

gsap.from(".hero-kicker",{y:20,opacity:0,duration:.7,delay:1.05,ease:"power3.out"});
gsap.from(".hero h1",{y:80,opacity:0,duration:1.15,delay:1.05,ease:"power4.out",stagger:.06});
gsap.from(".hero-copy p,.hero-actions",{y:25,opacity:0,duration:.7,delay:1.3,stagger:.12,ease:"power3.out"});
gsap.from(".brand",{opacity:0,x:-20,duration:.7,delay:1.1});

gsap.to(".hero-orb",{yPercent:-12,rotation:8,duration:7,ease:"sine.inOut",yoyo:true,repeat:-1});

document.querySelectorAll(".service-grid article,.project,.process-list>div").forEach(el=>{
  gsap.from(el,{y:45,opacity:0,duration:.75,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
});

gsap.from(".flow span",{scale:.72,opacity:0,stagger:.1,duration:.45,ease:"back.out(1.7)",scrollTrigger:{trigger:".flow",start:"top 82%",once:true}});

menuBtn.addEventListener("click",()=>{
  const open = mobileMenu.style.display==="flex";
  mobileMenu.style.display = open ? "none" : "flex";
  menuBtn.textContent = open ? "☰" : "×";
  menuBtn.setAttribute("aria-expanded", String(!open));
});
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mobileMenu.style.display="none";
  menuBtn.textContent="☰";
  menuBtn.setAttribute("aria-expanded","false");
}));


const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
};
window.addEventListener("scroll", updateProgress, {passive:true});
updateProgress();

if (window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".service-grid article").forEach(card=>{
    card.addEventListener("mousemove", e=>{
      const r = card.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      gsap.to(card,{rotationY:x*2,rotationX:-y*2,duration:.25,overwrite:true});
    });
    card.addEventListener("mouseleave",()=>gsap.to(card,{rotationY:0,rotationX:0,duration:.35}));
  });
}

/* Premium interactions: sticky nav, pointer light, and gentle magnetic CTAs */
(() => {
  const nav=document.querySelector('.nav');
  const hero=document.querySelector('.hero');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScroll=()=>{if(nav)nav.classList.toggle('is-scrolled',window.scrollY>36);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(hero && window.matchMedia('(pointer:fine)').matches && !reduced){
    hero.addEventListener('pointermove',event=>{
      const rect=hero.getBoundingClientRect();
      hero.style.setProperty('--pointer-x',`${((event.clientX-rect.left)/rect.width)*100}%`);
      hero.style.setProperty('--pointer-y',`${((event.clientY-rect.top)/rect.height)*100}%`);
    },{passive:true});
  }
  if(!reduced && window.gsap){
    gsap.utils.toArray('.section-head h2,.automation h2,.about-grid h2,.contact h2').forEach(el=>{
      gsap.from(el,{y:38,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}});
    });
    gsap.utils.toArray('.project').forEach((el,i)=>{
      gsap.from(el,{y:55,opacity:0,scale:.975,duration:.85,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
    });
    document.querySelectorAll('.primary-btn,.nav-cta,.big-link').forEach(el=>{
      el.addEventListener('pointermove',e=>{
        const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
        gsap.to(el,{x:x*.08,y:y*.12,duration:.25,ease:'power2.out'});
      });
      el.addEventListener('pointerleave',()=>gsap.to(el,{x:0,y:0,duration:.5,ease:'elastic.out(1,.45)'}));
    });
  }
})();
