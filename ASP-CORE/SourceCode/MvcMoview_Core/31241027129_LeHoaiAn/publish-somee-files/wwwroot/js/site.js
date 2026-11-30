(() => {
 const hero=document.querySelector('.hero-carousel');
 if(hero){const track=hero.querySelector('.hero-track'), viewport=hero.querySelector('.hero-viewport'), slides=[...track.children], dots=[...hero.querySelectorAll('[data-slide]')];let offset=0;if(slides.length>1){const before=slides[slides.length-1].cloneNode(true),after=slides[0].cloneNode(true);for(const clone of [before,after]){clone.inert=true;clone.setAttribute('aria-hidden','true');}track.prepend(before);track.append(after);offset=1;}let index=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=false,start=0;
 const show=(i)=>{index=(i+slides.length)%slides.length;const width=slides[0].offsetWidth;const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.style.transform=`translateX(${(viewport.clientWidth-width)/2-(index+offset)*(width+gap)}px)`;slides.forEach((s,n)=>{s.classList.toggle('is-active',n===index);s.inert=n!==index;});dots.forEach((d,n)=>{d.classList.toggle('active',n===index);d.setAttribute('aria-current',n===index?'true':'false');});};
 const summaryDialog = document.querySelector('#movie-summary-dialog');
 const schedule=()=>{clearInterval(timer);if(!paused&&!hover&&!summaryDialog?.open&&slides.length>1)timer=setInterval(()=>show(index+1),5000);};
 if (summaryDialog) {
   const dialogTitle = summaryDialog.querySelector('#movie-summary-title');
   const dialogText = summaryDialog.querySelector('.movie-summary-text');
   const summaries = slides.flatMap(slide => [...slide.querySelectorAll('.hero-summary p')]);
   const updateSummaryButtons = () => {
     for (const summary of summaries) {
       summary.nextElementSibling.hidden = summary.scrollHeight <= summary.clientHeight;
     }
   };
   const summaryObserver = new ResizeObserver(updateSummaryButtons);
   for (const summary of summaries) {
     summaryObserver.observe(summary);
     summary.nextElementSibling.addEventListener('click', () => {
       dialogTitle.textContent = summary.closest('.hero-slide').getAttribute('aria-label');
       dialogText.textContent = summary.textContent.trim();
       summaryDialog.showModal();
       schedule();
     });
   }
   document.fonts.ready.then(updateSummaryButtons);
   summaryDialog.addEventListener('close', schedule);
 }
 const go=i=>{show(i);schedule();};hero.querySelector('.prev')?.addEventListener('click',()=>go(index-1));hero.querySelector('.next')?.addEventListener('click',()=>go(index+1));dots.forEach(d=>d.addEventListener('click',()=>go(Number(d.dataset.slide))));const pause=hero.querySelector('.pause-slide');function updatePause(){if(pause){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}}pause?.addEventListener('click',()=>{paused=!paused;updatePause();schedule();});hero.addEventListener('mouseenter',()=>{hover=true;schedule()});hero.addEventListener('mouseleave',()=>{hover=false;schedule()});hero.addEventListener('focusin',()=>{hover=true;schedule()});hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){hover=false;schedule()}});hero.addEventListener('touchstart',e=>start=e.changedTouches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)go(index+(dx<0?1:-1));},{passive:true});window.addEventListener('resize',()=>show(index));show(0);updatePause();schedule();}
 const cards=[...document.querySelectorAll('.movie-card')], buttons=[...document.querySelectorAll('.category')], search=document.querySelector('.movie-search');let genre='all';const filter=()=>{let count=0;cards.forEach(c=>{const ok=(genre==='all'||c.dataset.genre===genre)&&c.dataset.title.toLowerCase().includes((search?.value||'').toLowerCase());c.hidden=!ok;if(ok)count++;});const empty=document.querySelector('.empty-state');if(empty)empty.hidden=count!==0||cards.length===0;};buttons.forEach(b=>b.addEventListener('click',()=>{genre=b.dataset.genre;buttons.forEach(x=>x.classList.toggle('active',x===b));filter();}));search?.addEventListener('input',filter);
})();
