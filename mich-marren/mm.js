(()=>{const D=window.MM,eo=[...document.querySelectorAll('.eo')],G=document.getElementById('lashes'),N=document.getElementById('nums'),en=document.getElementById('en'),et=document.getElementById('et'),go=document.getElementById('go');const ns='http://www.w3.org/2000/svg';
const pt=t=>{const x=(1-t)*(1-t)*40+2*(1-t)*t*200+t*t*360,y=(1-t)*(1-t)*150+2*(1-t)*t*40+t*t*150;const dx=2*(1-t)*160+2*t*160,dy=2*(1-t)*(-110)+2*t*110;return{x,y,dx,dy}};
const L=[],T=[];for(let k=0;k<9;k++){const l=document.createElementNS(ns,'line');G.appendChild(l);L.push(l);const t=document.createElementNS(ns,'text');N.appendChild(t);T.push(t)}
function set(i){const e=D.e[i];for(let k=0;k<9;k++){const p=pt(.1+k*.1),len=e.L[k]*6;let nx=p.dy,ny=-p.dx;const m=Math.hypot(nx,ny);nx/=m;ny/=m;if(ny>0){nx=-nx;ny=-ny}nx+=(k-4)*.06;
L[k].setAttribute('x1',p.x);L[k].setAttribute('y1',p.y);L[k].setAttribute('x2',p.x+nx*len);L[k].setAttribute('y2',p.y+ny*len);T[k].setAttribute('x',p.x+nx*(len+12));T[k].setAttribute('y',p.y+ny*(len+12));T[k].textContent=e.L[k]}
eo.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));en.textContent=e.n;et.textContent=e.t;
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Mich Marren! Vi o vosso site. Tenho olhos '+['amendoados','redondos','caídos','encapuzados','juntos'][i]+' e quero marcar um desenho de pestanas feito para mim.')}
eo.forEach((b,k)=>b.addEventListener('click',()=>set(k)));set(0);})();
