(() => {
  'use strict';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-toggle'), nav = document.getElementById('site-nav');
  const closeMenu = () => { menu?.setAttribute('aria-expanded','false'); menu?.setAttribute('aria-label','Open menu'); nav?.classList.remove('open'); };
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Close menu':'Open menu'); nav?.classList.toggle('open',open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  window.matchMedia('(min-width: 761px)').addEventListener('change',closeMenu);
  const photo=document.querySelector('.hero-photo');
  let queued=false;
  const update=()=>{
    header?.classList.toggle('scrolled',window.scrollY>12);
    if(photo&&!prefersReduced.matches){
      const rect=photo.getBoundingClientRect();
      if(rect.bottom>0 && rect.top<innerHeight){
        const shift=Math.max(-10,Math.min(1,-4+(window.scrollY*0.015)));
        photo.style.setProperty('--image-y',shift+'%');
      }
    }
    queued=false;
  };
  const onScroll=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true}); update();
  if(!prefersReduced.matches&&'IntersectionObserver' in window){
    document.documentElement.classList.add('js-motion');
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
    },{threshold:.12,rootMargin:'0px 0px -24px 0px'});
    document.querySelectorAll('.reveal').forEach((item,i)=>{item.style.transitionDelay=((i%3)*55)+'ms';observer.observe(item);});
  }
  prefersReduced.addEventListener('change',e=>{if(e.matches){document.documentElement.classList.remove('js-motion');document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}});
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const details=[...document.querySelectorAll('.program')];
  const animations=new WeakMap();
  details.forEach(item=>{
    const summary=item.querySelector('summary');
    summary.addEventListener('click',event=>{
      if(prefersReduced.matches||!Element.prototype.animate)return;
      event.preventDefault();
      const old=animations.get(item);
      if(old){old.cancel();animations.delete(item);item.style.height='';item.style.overflow='';}
      const wasOpen=item.open;
      const start=item.offsetHeight;
      if(!wasOpen)item.open=true;
      const end=wasOpen?summary.offsetHeight+1:item.offsetHeight;
      item.style.overflow='hidden';
      const animation=item.animate([{height:start+'px'},{height:end+'px'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
      animations.set(item,animation);
      animation.onfinish=()=>{item.open=!wasOpen;item.style.overflow='';item.style.height='';animations.delete(item);};
      animation.oncancel=()=>{item.style.overflow='';item.style.height='';};
    });
  });
  const form=document.getElementById('contact-form');
  if(form){
    const interest=document.getElementById('interest'), selected=new URLSearchParams(location.search).get('interest');
    if([...interest.options].some(o=>o.value===selected))interest.value=selected;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const f=new FormData(form), subject='UTUME ATARI AFRICA — '+interest.selectedOptions[0].text;
      const body='Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\n\n'+f.get('message');
      document.getElementById('form-status').textContent='Your email application should open. If it does not, email info@utumeatariafrica.org directly.';
      location.href='mailto:info@utumeatariafrica.org?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    });
  }
})();
