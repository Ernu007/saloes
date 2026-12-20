(()=>{const sb=[...document.querySelectorAll('.sb')],sp=[...document.querySelectorAll('.sp')],fill=document.getElementById('fill');
function set(i){sb.forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.classList.toggle('done',k<i)});sp.forEach((p,k)=>p.hidden=k!==i);fill.style.width=(i/(sb.length-1)*100)+'%'}
sb.forEach((b,k)=>b.addEventListener('click',()=>set(k)));set(0);})();
