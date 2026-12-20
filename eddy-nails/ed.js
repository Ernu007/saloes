(()=>{const D=window.ED,fg=document.getElementById('fg'),ns='http://www.w3.org/2000/svg',btns=[...document.querySelectorAll('.shp button')],ln=document.getElementById('ln'),lnt=document.getElementById('lnt'),
fr=document.getElementById('fr'),go=document.getElementById('go'),figs=[...document.querySelectorAll('#rg figure')],ct=document.getElementById('ct');
const LEN=[34,58,86],LN=['Curta','Média','Longa'],LP=['curtas','médias','longas'],SP={stiletto:'stiletto',amendoa:'em amêndoa',quadrada:'quadradas',bailarina:'bailarina'};let s='amendoa';
// 4 dedos: x, topo do dedo, largura, inclinação
const F=[[95,150,46,-7],[175,118,50,-2],[255,124,50,3],[330,162,44,9]];
function nail(sh,w,L){const h=w/2,b=w*.95,B=`L${h} ${b*.55} Q${h} ${b} 0 ${b} Q${-h} ${b} ${-h} ${b*.55} Z`;switch(sh){case'quadrada':return`M${-h} 0 L${-h} ${-L} L${h} ${-L} L${h} 0 `+B;
 case'stiletto':return`M${-h} 0 C${-h} ${-L*.45} ${-h*.25} ${-L*.85} 0 ${-L-8} C${h*.25} ${-L*.85} ${h} ${-L*.45} ${h} 0 `+B;
 case'bailarina':return`M${-h} 0 L${-h*.55} ${-L} L${h*.55} ${-L} L${h} 0 `+B;default:return`M${-h} 0 C${-h} ${-L*.75} ${-h*.45} ${-L} 0 ${-L} C${h*.45} ${-L} ${h} ${-L*.75} ${h} 0 `+B}}
const parts=F.map(([x,y,w,r],i)=>{const gg=document.createElementNS(ns,'g');gg.setAttribute('transform',`translate(${x} ${y}) rotate(${r})`);
 const fn=document.createElementNS(ns,'rect');fn.setAttribute('class','fn');fn.setAttribute('x',-w/2-8);fn.setAttribute('y',-4);fn.setAttribute('width',w+16);fn.setAttribute('height',260);fn.setAttribute('rx',(w+16)/2);
 const cp=document.createElementNS(ns,'clipPath');cp.id='c'+i;const cr=document.createElementNS(ns,'rect');cr.setAttribute('x',-60);cr.setAttribute('width',120);cp.appendChild(cr);
 const nl=document.createElementNS(ns,'path');nl.setAttribute('class','nl');const tp=document.createElementNS(ns,'path');tp.setAttribute('class','tip');tp.setAttribute('clip-path',`url(#c${i})`);
 gg.append(cp,fn,nl,tp);fg.appendChild(gg);return{nl,tp,cr,w}});
function upd(){const L=LEN[+ln.value];lnt.textContent=LN[+ln.value];
 parts.forEach(p=>{const d=nail(s,p.w,L);p.nl.setAttribute('d',d);p.tp.setAttribute('d',d);p.cr.setAttribute('y',-L-20);p.cr.setAttribute('height',fr.checked?L*.32+20:0)});
 btns.forEach(b=>{const on=b.dataset.s===s;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 let n=0;figs.forEach(f=>{const show=f.dataset.s===s&&(!fr.checked||f.dataset.f==='1');f.hidden=!show;if(show){n++;f.classList.remove('in');void f.offsetWidth;f.classList.add('in')}});
 if(n===0)figs.forEach(f=>{if(f.dataset.s===s){f.hidden=false;n++}});ct.textContent=n;
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Eddy! Vi o teu site e quero unhas '+SP[s]+', '+LP[+ln.value]+(fr.checked?', em francesinha':'')+'. Quanto fica e quando tens vaga?')}
btns.forEach(b=>b.addEventListener('click',()=>{s=b.dataset.s;upd()}));ln.addEventListener('input',upd);fr.addEventListener('change',upd);upd();})();
