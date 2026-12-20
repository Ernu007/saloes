(()=>{const D=window.MB,sl=document.getElementById('sl'),sr=document.getElementById('sr'),beam=document.getElementById('beam'),df=document.getElementById('df'),
gl=document.getElementById('gl'),gr=document.getElementById('gr'),f=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');sl.value=0;sr.value=1;
const msg=o=>'https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Miss! Vi o vosso site e quero '+o.n+' ('+f(o.p)+' MT). Quando têm vaga?');
function side(sel,ph,pp,inc){const o=D.o[+sel.value];document.querySelectorAll('#'+ph+' img').forEach(im=>im.classList.toggle('on',+im.dataset.i===+sel.value));document.getElementById(pp).textContent=f(o.p)+' MT';document.getElementById(inc).textContent=o.inc;return o}
function upd(){const a=side(sl,'pl','ppl','il'),b=side(sr,'pr','ppr','ir'),d=a.p-b.p;beam.style.transform='rotate('+Math.max(-14,Math.min(14,-d/150))+'deg)';df.textContent=f(Math.abs(d));gl.href=msg(a);gr.href=msg(b)}
sl.addEventListener('change',upd);sr.addEventListener('change',upd);upd();})();
