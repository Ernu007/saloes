(()=>{const D=window.MF,tabs=[...document.querySelectorAll('.tabs button')],ad=document.getElementById('ad'),sp=document.getElementById('sp'),mp=document.getElementById('mp'),ln=document.getElementById('ln'),dots=document.getElementById('dots'),
cks=[...document.querySelectorAll('#svs input')],tt=document.getElementById('tt'),go=document.getElementById('go'),ns='http://www.w3.org/2000/svg';let b=0;
function route(n){const P=[];for(let i=0;i<n;i++){const y=30+i*(360/(Math.max(n-1,1))),x=150+Math.sin(i*1.9+b)*90;P.push([x,y])}
 let d='M'+P[0][0]+' '+P[0][1];for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i];d+=` C${x0} ${(y0+y1)/2} ${x1} ${(y0+y1)/2} ${x1} ${y1}`}ln.setAttribute('d',d);
 dots.innerHTML='';P.forEach(([x,y])=>{const c=document.createElementNS(ns,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',9);dots.appendChild(c)});
 const L=ln.getTotalLength();ln.style.transition='none';ln.style.strokeDashoffset=L;ln.style.strokeDasharray=L;void ln.getBoundingClientRect();ln.style.transition='stroke-dashoffset 1.4s ease';ln.style.strokeDashoffset=0}
function pick(i){b=i;const B=D.b[i];tabs.forEach((t,j)=>{t.classList.toggle('on',j===i);t.setAttribute('aria-selected',j===i)});ad.textContent=B.a;
 sp.innerHTML=B.st.map((s,k)=>`<li style="animation-delay:${k*.18}s">${s}</li>`).join('');mp.href='https://www.google.com/maps/search/?api=1&query='+B.q;route(B.st.length);upd()}
function upd(){const sel=cks.filter(c=>c.checked);tt.textContent=sel.reduce((a,c)=>a+ +c.dataset.p,0).toLocaleString('pt-PT');const B=D.b[b];
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Marina! Vi o vosso site e quero marcar na casa de '+B.n+': '+(sel.length?sel.map(c=>c.dataset.n+' ('+c.dataset.p+' MT)').join(', '):'quero saber os serviços')+'. Quando têm vaga?')}
tabs.forEach((t,i)=>t.addEventListener('click',()=>pick(i)));cks.forEach(c=>c.addEventListener('change',upd));pick(0);})();
