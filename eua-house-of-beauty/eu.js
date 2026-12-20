(()=>{const P=window.EU.phone;
const lw=document.getElementById('lw'),ln=document.getElementById('ln'),im=lw.querySelector('img'),Z=2.6;
function mv(x,y){const r=lw.getBoundingClientRect(),w=ln.offsetWidth,px=x-r.left,py=y-r.top;if(px<0||py<0||px>r.width||py>r.height){lw.classList.remove('on');return}
 lw.classList.add('on');ln.style.transform=`translate(${px-w/2}px,${py-w/2}px)`;ln.style.backgroundImage=`url(${im.currentSrc||im.src})`;ln.style.backgroundSize=`${r.width*Z}px ${r.height*Z}px`;ln.style.backgroundPosition=`${-(px*Z-w/2)}px ${-(py*Z-w/2)}px`}
lw.addEventListener('pointermove',e=>mv(e.clientX,e.clientY));lw.addEventListener('pointerdown',e=>mv(e.clientX,e.clientY));lw.addEventListener('pointerleave',()=>lw.classList.remove('on'));
const vt=document.getElementById('vt'),vf=document.getElementById('vf'),vv=document.getElementById('vv'),ot=document.getElementById('ot'),of=document.getElementById('of'),ov=document.getElementById('ov'),
seal=document.getElementById('seal'),go=document.getElementById('go'),cd=document.getElementById('cd');
function upd(){ot.textContent=vt.value.trim()||'...';of.textContent=vf.value.trim()||'...';ov.textContent=vv.value;cd.classList.remove('sealed');go.hidden=true;seal.hidden=false}
[vt,vf].forEach(x=>x.addEventListener('input',upd));vv.addEventListener('change',upd);
seal.addEventListener('click',()=>{if(!vt.value.trim()){vt.focus();return}cd.classList.add('sealed');seal.hidden=true;go.hidden=false;
 go.href='https://wa.me/258'+P+'?text='+encodeURIComponent('Olá EUA! Vi o vosso site e quero um Gift Voucher. Para: '+vt.value.trim()+'. De: '+(vf.value.trim()||'(o meu nome)')+'. Oferecer: '+vv.value+'. Qual é o valor e como recebo o voucher?');go.focus()});})();
