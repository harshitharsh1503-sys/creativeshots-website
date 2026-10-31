document.addEventListener('DOMContentLoaded',()=>{
  const cards=[...document.querySelectorAll('[data-reveal]')];
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    }),{threshold:.12});
    cards.forEach(card=>observer.observe(card));
  }else cards.forEach(card=>card.classList.add('is-visible'));
  const filterButtons=[...document.querySelectorAll('[data-filter]')];
  filterButtons.forEach(button=>button.addEventListener('click',()=>{
    filterButtons.forEach(b=>b.classList.toggle('is-active',b===button));
    const value=button.dataset.filter;
    document.querySelectorAll('.pf-sample').forEach(card=>{
      card.hidden=value!=='all' && card.dataset.category!==value;
      if(!card.hidden) card.classList.add('is-visible');
    });
  }));
  const dialog=document.querySelector('.pf-lightbox');
  if(!dialog)return;
  const image=dialog.querySelector('img'),caption=dialog.querySelector('p');
  document.querySelectorAll('.pf-sample-open').forEach(button=>button.addEventListener('click',()=>{
    image.src=button.dataset.full;image.alt=button.querySelector('img').alt;
    caption.textContent=button.dataset.caption||'CreativeShots portfolio sample';
    dialog.showModal();
  }));
  dialog.querySelector('.pf-lightbox-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
});
