(()=>{const A=window.AX,card=document.getElementById('card'),btn=document.getElementById('draw');let bag=[],busy=false,n=0;
const W=t=>'https://wa.me/258'+A.phone+'?text='+encodeURIComponent(t);
function pick(){if(!bag.length){bag=A.c.map((_,i)=>i);for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}}return bag.pop()}
function show(i){const C=A.c[i],im=document.getElementById('cimg');im.src=C.s;im.alt='Unhas da Axial Beauty publicadas a '+C.d+' com a frase: '+C.t;
 document.getElementById('ctxt').textContent='“'+C.t+'”';document.getElementById('cdt').textContent='Publicado a '+C.d;
 document.getElementById('pc').href=W('Olá Axial! Tirei a carta "'+C.t+'" no teu site e quero as unhas que vieram com ela ('+C.d+'). Quando tens vaga?');
 const al=W('Olá Axial! Tirei a carta "'+C.t+'" no teu site. Quero saber mais sobre a tua formação em negócios da beleza.');document.getElementById('pa').href=al;document.getElementById('pa2').href=al;
 document.getElementById('paths').hidden=false}
btn.addEventListener('click',()=>{if(busy)return;busy=true;const i=pick();n++;
 const flip=()=>{show(i);card.classList.remove('out');void card.offsetWidth;card.classList.add('on');btn.textContent='Tirar outra carta';setTimeout(()=>busy=false,800)};
 if(card.classList.contains('on')){card.classList.add('out');setTimeout(()=>{card.style.transition='none';card.classList.remove('on','out');void card.offsetWidth;card.style.transition='';requestAnimationFrame(flip)},350)}else flip()});
})();
