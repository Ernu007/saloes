(()=>{const D=window.NL,ns='http://www.w3.org/2000/svg',ls=document.getElementById('ls'),tk=document.getElementById('tk'),btns=[...document.querySelectorAll('.st')],imgs=[...document.querySelectorAll('#stk img')],
nm=document.getElementById('nm'),mm=document.getElementById('mm'),pr=document.getElementById('pr'),go=document.getElementById('go');
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
// curva da pálpebra: Q(60,200) (300,60) (540,200)
const pt=t=>({x:(1-t)*(1-t)*60+2*(1-t)*t*300+t*t*540,y:(1-t)*(1-t)*200+2*(1-t)*t*60+t*t*200});
const nrm=t=>{const dx=2*(1-t)*(240)+2*t*(240),dy=2*(1-t)*(-140)+2*t*(140),l=Math.hypot(dx,dy);return {x:dy/l,y:-dx/l}};
const len={doll:t=>.55+.35*Math.sin(Math.PI*t),fox:t=>.3+.75*Math.pow(t,1.4),cat:t=>.35+.7*Math.pow(t,2.2),wispy:(t,i)=>(.5+.25*Math.sin(Math.PI*t))*(i%5===0?1.45:.85),tuf:t=>.5+.3*Math.sin(Math.PI*t)};
const lift={doll:0,fox:.55,cat:.4,wispy:.1,tuf:.05};
function draw(s){ls.innerHTML='';tk.innerHTML='';const N=s.shape==='tuf'?14:30,dens=s.d;let k=0;
 for(let i=0;i<N;i++){const t=.04+.92*i/(N-1),p=pt(t),n=nrm(t),L=95*len[s.shape](t,i);
  for(let j=0;j<dens;j++){const sp=(j-(dens-1)/2)*(s.shape==='tuf'?.09:.16),a=Math.atan2(n.y,n.x)+lift[s.shape]*(t-.3)+sp,ex=p.x+Math.cos(a)*L,ey=p.y+Math.sin(a)*L,
   cx=p.x+Math.cos(a)*L*.55-Math.sin(a)*L*.18,cy=p.y+Math.sin(a)*L*.55+Math.cos(a)*L*.18,e=document.createElementNS(ns,'path');
   e.setAttribute('d',`M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);e.setAttribute('stroke-width',j===0?2.4:1.6);
   if(!red){e.style.opacity=0;e.style.transition='opacity .35s';setTimeout(()=>e.style.opacity=1,8*k++)}ls.appendChild(e)}}
 const lab=(t,txt)=>{const p=pt(t),y=p.y+(t>.5?40:30);const tx=document.createElementNS(ns,'text');tx.setAttribute('x',p.x);tx.setAttribute('y',y+30);tx.setAttribute('text-anchor','middle');tx.textContent=txt;tk.appendChild(tx)};
 if(s.shape==='cat'){lab(.12,'10 mm');lab(.88,'14 mm')}else if(s.mm&&/^T-/.test(s.mm))lab(.5,s.mm)}
function pick(i){const s=D.s[i];btns.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)});imgs.forEach((im,j)=>im.classList.toggle('on',j===i));
 nm.textContent=s.n;mm.textContent=s.mm;pr.textContent=s.p;draw(s);
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Neide! Vi o teu site e quero fazer '+s.n+' ('+s.p+' MT). Como está a fila? Quero passar aí.')}
btns.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));pick(0);})();
