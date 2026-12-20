(()=>{const D=window.LW,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
const NS='http://www.w3.org/2000/svg',lid=document.getElementById('lid'),hit=document.getElementById('hit'),G=document.getElementById('lashes'),L=lid.getTotalLength(),nf=document.getElementById('nf'),svg=document.getElementById('eye');let n=0,T=0;
function lash(f){const p=lid.getPointAtLength(L*f),q=lid.getPointAtLength(Math.min(L,L*f+1)),a=Math.atan2(q.y-p.y,q.x-p.x)-Math.PI/2;const len=34+Math.sin(f*Math.PI)*34+Math.random()*8,tilt=(f-.5)*.9;
 const x2=p.x+Math.cos(a+tilt)*len,y2=p.y+Math.sin(a+tilt)*len;const l=document.createElementNS(NS,'line');l.setAttribute('x1',p.x);l.setAttribute('y1',p.y);l.setAttribute('x2',x2);l.setAttribute('y2',y2);l.style.transformOrigin=p.x+'px '+p.y+'px';G.append(l);n++;nf.textContent=n;upd()}
function nearest(x,y){let best=0,bd=1e9;for(let i=0;i<=60;i++){const p=lid.getPointAtLength(L*i/60),d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;best=i/60}}return best}
hit.addEventListener('click',ev=>{const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const s=pt.matrixTransform(svg.getScreenCTM().inverse());const f=nearest(s.x,s.y);if(f>.03&&f<.97)lash(f)});
document.getElementById('add').addEventListener('click',()=>{for(let i=0;i<5;i++)setTimeout(()=>lash(.05+Math.random()*.9),i*90)});
document.getElementById('clr').addEventListener('click',()=>{G.innerHTML='';n=0;nf.textContent=0;upd()});
const tg=document.getElementById('tg'),cn=document.getElementById('cn'),cl=document.getElementById('cl'),cp=document.getElementById('cp'),go=document.getElementById('go');
function fmt(f){const m=f.match(/ig-(\d{4})-(\d\d)-(\d\d)/);return m[3]+'/'+m[2]+'/'+m[1]}
document.querySelectorAll('.ty').forEach(b=>b.addEventListener('click',()=>{T=+b.dataset.i;document.querySelectorAll('.ty').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));const t=D.t[T];tg.innerHTML='';
 t.ph.forEach((p,i)=>{const f=document.createElement('figure');f.style.animationDelay=(i*70)+'ms';f.innerHTML='<img alt=""><figcaption></figcaption>';f.firstChild.src='assets/'+p;f.firstChild.alt='Unhas '+t.n+' da Nail Art Matola';f.lastChild.textContent=fmt(p);tg.append(f)});
 document.getElementById('tn').textContent=t.n;cn.checked=true;upd()}));
function upd(){if(n>0)cl.checked=true;const xs=[];if(cn.checked)xs.push('unhas '+D.t[T].n.toLowerCase());if(cl.checked)xs.push('pestanas fio a fio');if(cp.checked)xs.push('unhas dos pés');
 let m='Olá Lola! Vi o teu site e quero marcar'+(xs.length?': '+xs.join(', '):'')+'. Quando tens vaga?';go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
[cn,cl,cp].forEach(x=>x.addEventListener('change',upd));upd();})();
