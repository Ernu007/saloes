(()=>{const D=window.SD,rg=document.getElementById('rg'),imgs=[...document.querySelectorAll('#stk img')],nm=document.getElementById('nm'),pr=document.getElementById('pr'),tx=document.getElementById('tx'),go=document.getElementById('go'),
P=[1,2,3].map(i=>document.getElementById('st'+i));const red=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur={a:.7,w:4},raf;
function path(a,w,off){let d='';for(let y=10;y<=510;y+=4){const amp=4+a*58*(0.55+0.45*y/510),x=110+off*16+Math.sin(y/(w*6)+off*1.7)*amp+Math.cos(y/(w*14))*a*10;d+=(y===10?'M':'L')+x.toFixed(1)+' '+y}return d}
function draw(a,w){P.forEach((p,i)=>p.setAttribute('d',path(a,w,i-1)))}
function anim(to){cancelAnimationFrame(raf);if(red){cur={...to};draw(cur.a,cur.w);return}const fr={...cur},t0=performance.now();
 const st=t=>{const k=Math.min(1,(t-t0)/600),e=1-Math.pow(1-k,3);cur={a:fr.a+(to.a-fr.a)*e,w:fr.w+(to.w-fr.w)*e};draw(cur.a,cur.w);if(k<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
function upd(){const i=+rg.value,s=D.s[i];imgs.forEach((im,j)=>im.classList.toggle('on',j===i));nm.textContent=s.n;pr.textContent=s.p?s.p:'Preço pelo WhatsApp';tx.textContent=s.t;anim({a:s.a,w:s.w});
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Sidy! Vi o vosso site e quero fazer '+s.n+(s.p?' ('+s.p+')':'')+'. Que dia têm vaga?')}
rg.addEventListener('input',upd);upd();})();
