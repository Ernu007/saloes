(()=>{const D=window.VT,segs=[...document.querySelectorAll('.seg button')],szW=document.getElementById('sz'),qv=document.getElementById('qv'),qm=document.getElementById('qm'),qp=document.getElementById('qp'),
nt=document.getElementById('nt'),bl=document.getElementById('bl'),tt=document.getElementById('tt'),go=document.getElementById('go'),bi=document.getElementById('bi');
const f=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');let k='pacote',sz=null,q=2;
function build(){const C=D.c[k];szW.innerHTML='';Object.entries(C.sz).forEach(([s,p],i)=>{const b=document.createElement('button');b.innerHTML=s+'<small>'+f(p)+' MT</small>';b.dataset.s=s;b.setAttribute('aria-pressed','false');
 b.addEventListener('click',()=>{sz=s;upd()});szW.appendChild(b)});sz=Object.keys(C.sz)[0];q=C.qd;bi.src='assets/'+C.f;nt.textContent=C.note;upd()}
function upd(){const C=D.c[k];q=Math.min(Math.max(q,C.q[0]),C.q[C.q.length-1]);qv.textContent=q;
 szW.querySelectorAll('button').forEach(b=>{const on=b.dataset.s===sz;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const unit=C.sz[sz],sub=unit*q,mo=C.mo||0,tot=sub+mo;
 bl.innerHTML='<dt>'+C.n+' '+sz+'</dt><dd>'+f(unit)+' MT</dd><dt>Quantidade</dt><dd>× '+q+'</dd>'+(C.mo?'<dt>Mão de obra</dt><dd>'+f(mo)+' MT</dd>':'<dt>Mão de obra</dt><dd>a confirmar</dd>');tt.textContent=f(tot);
 go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent('Olá Valentina! Vi o vosso site e quero '+q+' '+(k==='pacote'?'pacotes':'saias')+' '+sz+' ('+f(unit)+' MT cada). O site deu '+f(tot)+' MT'+(C.mo?' com mão de obra':' sem a mão de obra')+'. Está certo? Quando posso ir?')}
segs.forEach(b=>b.addEventListener('click',()=>{k=b.dataset.k;segs.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});build()}));
qm.addEventListener('click',()=>{q--;upd()});qp.addEventListener('click',()=>{q++;upd()});build();})();
