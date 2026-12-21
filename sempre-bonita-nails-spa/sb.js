(()=>{const D=window.AS,chips=[...document.querySelectorAll('.ch')],slider=document.getElementById('regua-in'),wrap=document.querySelector('.regua-wrap'),rgLbl=document.getElementById('rgLbl'),tierEl=document.getElementById('tier'),bt=document.getElementById('bt'),go=document.getElementById('go'),hrFill=document.querySelector('.hr-fill');
let svcKey='gel';
const ticks=['Recém-feitas','1 semana','2 semanas','3+ semanas'];
const fillPct=['6%','38%','68%','100%'];
function current(){return D.svc[svcKey]}
function msg(){const s=current(),val=+slider.value,hasMn=s.mn!==null;
let tier,price;
if(!hasMn){tier='Preço único';price=s.ap;wrap.classList.add('is-disabled');rgLbl.textContent=s.n+' tem preço único, sem manutenção';}
else{wrap.classList.remove('is-disabled');rgLbl.textContent='Há quanto tempo fizeste as unhas? '+ticks[val];
if(val<=1){tier='Aplicação';price=s.ap;}else{tier='Manutenção';price=s.mn;}}
tierEl.textContent=tier;bt.textContent=s.n+' · '+price+'MT';
if(hrFill)hrFill.style.width=fillPct[val];
let m='Olá! Vi o vosso site e quero marcar '+s.n+' ('+tier.toLowerCase()+'), preço '+price+'MT.';
go.textContent='Marcar '+price+'MT';
go.href='https://wa.me/258'+D.phone+'?text='+encodeURIComponent(m)}
chips.forEach(b=>b.addEventListener('click',()=>{svcKey=b.dataset.s;chips.forEach(x=>x.setAttribute('aria-pressed',x===b));msg()}));
slider.addEventListener('input',msg);
msg();})();
