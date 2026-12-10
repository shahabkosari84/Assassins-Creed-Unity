document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.getElementById('loader');
  window.addEventListener('load',()=>setTimeout(()=>loader.classList.add('done'),450));
  setTimeout(()=>loader.classList.add('done'),2600);

  const menu=document.getElementById('menuToggle'), nav=document.getElementById('nav');
  menu.addEventListener('click',()=>nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach((entry,index)=>{
      if(entry.isIntersecting){
        entry.target.style.transitionDelay=(Math.min(index,5)*70)+'ms';
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

  const backTop=document.getElementById('backTop');
  window.addEventListener('scroll',()=>{
    backTop.classList.toggle('show',window.scrollY>600);
    document.querySelectorAll('section[id]').forEach(section=>{
      const top=section.offsetTop-130, bottom=top+section.offsetHeight;
      const link=nav.querySelector(`a[href="#${section.id}"]`);
      if(link) link.classList.toggle('active',window.scrollY>=top&&window.scrollY<bottom);
    });
  },{passive:true});
  backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Interactive gallery lightbox
  const lightbox=document.getElementById('lightbox'), lightboxImage=document.getElementById('lightboxImage');
  document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{
    lightboxImage.src=item.dataset.full; lightbox.classList.add('open'); document.body.classList.add('lock');
  }));
  function closeLightbox(){lightbox.classList.remove('open');document.body.classList.remove('lock');}
  document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

  // Spoiler notice acknowledgement
  document.getElementById('spoilerToggle').addEventListener('click',e=>{
    e.currentTarget.parentElement.style.opacity='.45';
    e.currentTarget.textContent='هشدار نمایش داده شد ✓';
    e.currentTarget.disabled=true;
  });

  // Soft cursor light on desktop
  const glow=document.querySelector('.cursor-glow');
  window.addEventListener('pointermove',e=>{
    if(window.innerWidth>700){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';}
  },{passive:true});

  // Subtle 3D tilt for character cards
  if(window.matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.character-card').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`translateY(-8px) perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`;
      });
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
  }
});