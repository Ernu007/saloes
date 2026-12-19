(()=>{const R=window.SR,svg=document.getElementById('svg'),NS='http://www.w3.org/2000/svg';let B=7;const st=[];
svg.insertAdjacentHTML('afterbegin','<defs><radialGradient id="gm" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f3e3b0"/><stop offset="1" stop-color="#c9a24f"/></radialGradient></defs>');
function upd(){const n=st.length,fl=document.getElementById('fl').checked,t=R.b[B].p+n*10+(fl?150:0);
 document.getElementById('tot').textContent=t.toLocaleString('pt-PT')+' MT';document.getElementById('cnt').textContent=n+(n===1?' pedrinha':' pedrinhas');
 let m='Olá Serana! Montei no teu site: '+R.b[B].n.toLowerCase();if(n)m+=' com '+n+(n===1?' pedrinha':' pedrinhas');if(fl)m+=' e flores 3D ou fitas';m+='. Deu cerca de '+t+' MT pelo teu menu. Quando tens vaga?';
 document.getElementById('go').href='https://wa.me/258'+R.phone+'?text='+encodeURIComponent(m)}
svg.addEventListener('click',e=>{const g=e.target.closest('.nl');if(!g||st.length>=60)return;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(g.getScreenCTM().inverse());
 if(q.x<4||q.x>72||q.y<6||q.y>168)return;const c=document.createElementNS(NS,'circle');c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);c.setAttribute('r',5.5);c.setAttribute('class','gem');
 c.style.transformOrigin=q.x+'px '+q.y+'px';g.querySelector('.gems').appendChild(c);st.push(c);upd()});
svg.setAttribute('tabindex','0');svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const g=svg.querySelectorAll('.nl')[st.length%5];const c=document.createElementNS(NS,'circle');
 c.setAttribute('cx',38);c.setAttribute('cy',40+(Math.floor(st.length/5)%6)*20);c.setAttribute('r',5.5);c.setAttribute('class','gem');g.querySelector('.gems').appendChild(c);st.push(c);upd()}});
document.getElementById('undo').addEventListener('click',()=>{const c=st.pop();c&&c.remove();upd()});
document.getElementById('clear').addEventListener('click',()=>{while(st.length)st.pop().remove();upd()});
document.querySelectorAll('.bs').forEach(b=>b.addEventListener('click',()=>{B=+b.dataset.i;document.querySelectorAll('.bs').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));upd()}));
document.getElementById('fl').addEventListener('change',upd);upd();
})();
