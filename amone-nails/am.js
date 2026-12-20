(()=>{const D=window.AM,hero=document.querySelector('.hero');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('on'),60));setTimeout(()=>hero.classList.add('on'),2500);
const live=Date.now()<new Date(D.end).getTime(),am=document.getElementById('amiga');if(!live){am.classList.add('over');document.getElementById('pnote').textContent='Escolhe o teu serviço e o da tua amiga e vê o total das duas pelo preçário da Amone.'}
const $=id=>document.getElementById(id),ACR=0;
function price(i,other){const [n,p]=D.o[i];return (live&&i===ACR&&other===ACR)?350:p}
function upd(src){const a=+$('s0').value,b=+$('s1').value,pa=price(a,b),pb=price(b,a);
 $('p0').textContent=pa+' MT';$('p1').textContent=pb+' MT';$('w0').textContent=pa<D.o[a][1]?D.o[a][1]+' MT':'';$('w1').textContent=pb<D.o[b][1]?D.o[b][1]+' MT':'';
 const full=D.o[a][1]+D.o[b][1],t=pa+pb;$('tt').textContent=t+' MT';$('sv').textContent=t<full?'Poupam '+(full-t)+' MT juntas':(live?'Escolham as duas Unhas Acrílicas para a promoção':'');
 const n0=$('n0').value.trim(),n1=$('n1').value.trim();
 let m='Olá Amone! Vi o teu site e queremos marcar as duas.';m+='\n'+(n0||'Eu')+': '+D.o[a][0];m+='\n'+(n1||'A minha amiga')+': '+D.o[b][0];
 if(t<full)m+='\nVimos a promoção Traz uma Amiga (350 MT cada).';m+='\nQuando têm vaga?';$('go').href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m);
 if(src){const h=$(src);h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop')}}
['s0','s1'].forEach((s,i)=>$(s).addEventListener('change',()=>upd('h'+i)));['n0','n1'].forEach(s=>$(s).addEventListener('input',()=>upd()));upd();
})();
