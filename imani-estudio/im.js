(()=>{const P=window.IM.phone,btns=[...document.querySelectorAll('.seg button')],dia=document.getElementById('dia'),dom=document.getElementById('dom'),
o1=document.getElementById('o1'),o2=document.getElementById('o2'),go=document.getElementById('go'),ch=document.getElementById('ch'),cg=document.getElementById('cg');
const T={tuf:{n:'Pestanas em tufinho',p:300,a:14,b:21,m:null},fio:{n:'Pestanas fio a fio',p:800,a:21,b:28,m:15}};let t='tuf';
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmt=d=>d.toLocaleDateString('pt-PT',{day:'numeric',month:'long'});const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const now=new Date();now.setHours(12,0,0,0);dia.value=ymd(add(now,1));dia.min=ymd(now);
function cal(d0,dA,dB,dM){cg.innerHTML='';const first=new Date(d0.getFullYear(),d0.getMonth(),1),end=add(dB,1);
 const mt=first.toLocaleDateString('pt-PT',{month:'long',year:'numeric'});ch.textContent=mt[0].toUpperCase()+mt.slice(1)+(dB.getMonth()!==d0.getMonth()?' e o mês seguinte':'');
 ['seg','ter','qua','qui','sex','sáb','dom'].forEach(w=>{const s=document.createElement('span');s.className='wd';s.textContent=w;cg.appendChild(s)});
 const pad=(first.getDay()+6)%7;for(let i=0;i<pad;i++)cg.appendChild(document.createElement('span'));
 const last=new Date(end.getFullYear(),end.getMonth()+1,0);for(let d=new Date(first);d<=last;d=add(d,1)){const s=document.createElement('span');s.textContent=d.getDate();
  const k=ymd(d);if(k===ymd(d0))s.className='d1';else if(dM&&k===ymd(dM))s.className='mt';else if(d>d0&&d<=dB)s.className='du';cg.appendChild(s)}}
function upd(){const x=T[t],d0=new Date(dia.value+'T12:00:00');if(isNaN(d0)){return}const dA=add(d0,x.a),dB=add(d0,x.b),dM=x.m?add(d0,x.m):null;
 o1.innerHTML=x.n+' a '+fmt(d0)+': devem durar até <b>'+fmt(dA)+' a '+fmt(dB)+'</b>.';
 o2.innerHTML=dM?'Manutenção recomendada a <b>'+fmt(dM)+'</b>.':'Quando acabarem, é só voltar a aplicar.';cal(d0,dA,dB,dM);
 go.href='https://wa.me/258'+P+'?text='+encodeURIComponent('Olá Imani! Vi o vosso site e quero marcar '+x.n.toLowerCase()+' ('+x.p+' MT) para '+fmt(d0)+(dom.checked?', ao domicílio':', no estúdio')+'.'+(dM?' Já agora fica marcada a manutenção para '+fmt(dM)+'?':'')+' Têm vaga?')}
btns.forEach(b=>b.addEventListener('click',()=>{t=b.dataset.t;btns.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});upd()}));
dia.addEventListener('change',upd);dom.addEventListener('change',upd);upd();
const cks=[...document.querySelectorAll('#cks input')],sc=document.getElementById('sc');cks.forEach(k=>k.addEventListener('change',()=>sc.textContent=cks.filter(x=>x.checked).length));})();
