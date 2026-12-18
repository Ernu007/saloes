(() => {
  'use strict';
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const solar = document.body.dataset.motion === 'solari';
  const dialog = $('dialog');
  all('.photo').forEach(button => button.addEventListener('click', () => {
    const img = button.querySelector('img');
    dialog.querySelector('img').src = img.src;
    dialog.querySelector('img').alt = img.alt;
    dialog.querySelector('p').textContent = img.alt;
    dialog.showModal();
  }));
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const progress = $('.progress');
  addEventListener('scroll', () => { progress.style.transform = `scaleX(${scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight)})`; }, {passive:true});
  // Native scrolling and accessible photo buttons remain available without GSAP.
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    let lenis, ticker;
    if (window.Lenis) {
      lenis = new Lenis({anchors:true, prevent:node => !!node.closest?.('dialog')});
      lenis.on('scroll', ScrollTrigger.update);
      ticker = time => lenis.raf(time*1000); gsap.ticker.add(ticker);
    }
    gsap.from('h1', {y:30, opacity:0, duration:.8, ease:'power3.out'});
    // Large visible photo depth, distinct compositions: bronze architectural pane / solar portrait pair.
    const hero = solar ? $('.hero-grid') : $('.hero-picture');
    const main = solar ? $('.hero-main') : $('.hero-picture');
    gsap.fromTo(main, {rotationY:solar ? -17 : 21, rotationX:solar ? 7 : -5, z:70}, {
      rotationY:solar ? 15 : -16, rotationX:solar ? -6 : 5, z:0, ease:'none',
      scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.7}
    });
    if (solar) gsap.fromTo('.hero-small', {rotationY:18,rotationZ:-7,z:100}, {
      rotationY:-15,rotationZ:5,y:-90,z:180,ease:'none',
      scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}
    });
    const cleanups=[];
    all('.rail').forEach(rail => {
      const track=rail.querySelector('.motion-track'), cards=[...track.children];
      rail.classList.add('motion-ready');
      const distance=()=>Math.max(0,track.scrollWidth-rail.clientWidth);
      if(innerHeight<560 || !distance()){rail.classList.remove('motion-ready');return;}
      rail.scrollLeft=0;
      const counter=rail.querySelector('.scroll-status');
      const tween=gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{
        id:'gallery-'+rail.id,trigger:rail,start:'top 100px',end:()=>'+='+Math.max(distance(),innerHeight),
        pin:true,scrub:.65,anticipatePin:1,invalidateOnRefresh:true,
        onUpdate:self=>{counter.textContent=`${String(Math.min(cards.length,1+Math.round(self.progress*(cards.length-1)))).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')} · Continua a rolar`;}
      }});
      cards.forEach((card,index)=>{
        const photo=card.querySelector('.photo');
        gsap.fromTo(photo,{rotationY:solar?26:-30,rotationX:solar?-5:0,z:-110,scale:.86,opacity:.4},
          {rotationY:0,rotationX:0,z:0,scale:1,opacity:1,ease:'none',
            scrollTrigger:{trigger:card,containerAnimation:tween,start:'left 96%',end:'left 40%',scrub:true}});
      });
      const focus=event=>{
        const card=event.target.closest('figure'); if(!card)return;
        const index=cards.indexOf(card), target=Math.min(distance(),Math.max(0,card.offsetLeft-rail.clientWidth*.12));
        const st=tween.scrollTrigger;
        rail.scrollLeft=0;
        const y=st.start+(target/Math.max(1,distance()))*(st.end-st.start);
        lenis ? lenis.scrollTo(y,{immediate:true}) : scrollTo({top:y,behavior:'instant'});
      };
      rail.addEventListener('focusin',focus);
      cleanups.push(()=>{rail.removeEventListener('focusin',focus);rail.classList.remove('motion-ready');counter.textContent='Desliza para explorar';});
    });
    all('[data-reveal]').forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
    all('.studio-grid .photo,.portrait-photo,.duo>figure,.service-image').forEach((el,i)=>{
      gsap.fromTo(el,{rotationY:(i%2?1:-1)*14,y:65,opacity:.25},{rotationY:0,y:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 42%',scrub:.6}});
    });
    all('.steps article,.planning article').forEach((el,i)=>gsap.from(el,{y:35,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
    all('.line-fill').forEach(el=>gsap.fromTo(el,{scaleX:0},{scaleX:1,transformOrigin:'left',scrollTrigger:{trigger:el,start:'top 90%',end:'top 35%',scrub:1}}));
    ScrollTrigger.sort(); ScrollTrigger.refresh();
    return()=>{cleanups.forEach(f=>f());if(ticker)gsap.ticker.remove(ticker);lenis?.destroy();};
  });
  let refreshTimer;
  const refresh=()=>{clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>ScrollTrigger.refresh(),150);};
  document.fonts.ready.then(refresh);
  all('img').forEach(img=>{if(!img.complete)img.addEventListener('load',refresh,{once:true});});
  all('details').forEach(el=>el.addEventListener('toggle',refresh));
})();
