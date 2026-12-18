/* One scroll owner. No wheel/touch interception, no GSAP pin spacers. */
(()=>{
 const all=s=>[...document.querySelectorAll(s)];
 if(window.ScrollTrigger)ScrollTrigger.getAll().forEach(t=>{t.animation?.kill();t.kill(true);});
 if(window.gsap){gsap.globalTimeline.clear();all('main *,section *,header *,footer *').forEach(el=>{if(el.hasAttribute('style'))gsap.set(el,{clearProps:'transform,translate,rotate,scale,opacity,visibility,clipPath,position,top,left,width,height,maxWidth,maxHeight,padding,margin'});});}
 all('.scroll-cinema,.bliss-pinned,.is-pinned,.motion-ready').forEach(el=>el.classList.remove('scroll-cinema','bliss-pinned','is-pinned','motion-ready'));
 // Remove the old focus handlers that repositioned the document on mouse clicks.
 const configs=[['.rail','.rail-track'],['.gallery-rail','.bliss-track'],['.gallery-pin','.nail-gallery'],['.gallery-window','.gallery-track'],['.rail','.motion-track']];
 const stories=[];
 configs.forEach(([railSel,trackSel])=>all(railSel).forEach(rail=>{
  let track=rail.querySelector(trackSel);if(!track)return;
  const clone=track.cloneNode(true);track.replaceWith(clone);track=clone;
  // Delegated lightbox: old listeners on cloned cards are deliberately replaced.
  track.addEventListener('click',e=>{const button=e.target.closest('button');if(!button)return;const im=button.querySelector('img'),box=document.querySelector('dialog');if(!im||!box)return;const target=box.querySelector('img');if(target){target.src=im.src;target.alt=im.alt;}if(!box.open)box.showModal();});
  const section=document.createElement('div');section.className='stable-story';rail.before(section);section.append(rail);rail.classList.add('stable-window');track.classList.add('stable-track');
  stories.push({section,rail,track,distance:0});
 }));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let queued=false;
 function measure(){stories.forEach(s=>{s.distance=Math.max(0,s.track.scrollWidth-s.rail.clientWidth);s.section.style.height=reduced.matches||innerHeight<550?'auto':`${s.rail.offsetHeight+s.distance}px`;});update();}
 function update(){queued=false;stories.forEach(s=>{const p=Math.max(0,Math.min(s.distance,100-s.section.getBoundingClientRect().top));s.track.style.transform=reduced.matches||innerHeight<550?'none':`translate3d(${-p}px,0,0)`;});}
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',measure);reduced.addEventListener('change',measure);
 document.fonts.ready.then(measure);all('img').forEach(im=>{if(!im.complete)im.addEventListener('load',measure,{once:true})});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('stable-reveal');observer.unobserve(e.target)}}),{threshold:.08});all('section>figure,section>div>figure').forEach(el=>observer.observe(el));
 measure();
})();
