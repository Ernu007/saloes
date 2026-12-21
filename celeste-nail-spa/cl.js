(()=>{const steps=[...document.querySelectorAll('.step')],bt=document.getElementById('bt');
const labels=['Limpeza','Esfoliação','Hidratação','Esmalte','Toque final'];
const io=new IntersectionObserver((es)=>{es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting)});
const onStep=steps.find(s=>s.classList.contains('on'));
if(onStep&&bt){const i=steps.indexOf(onStep);bt.textContent='Passo '+(i+1)+' de '+steps.length+': '+labels[i];}
},{threshold:.5});
steps.forEach(s=>io.observe(s));})();
