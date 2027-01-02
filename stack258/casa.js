/* Casa: pedidos, reservas, conta do cliente e painel da loja.
   Tudo vive no aparelho. Com uma "sala" (QR do painel) os aparelhos falam entre si, sempre cifrado. */
window.Casa=(cf=>{
const tryd=(f,d)=>{try{return f()}catch(e){return d}},le=(k,d)=>tryd(()=>JSON.parse(localStorage.getItem(k))??d,d),gr=(k,v)=>tryd(()=>localStorage.setItem(k,JSON.stringify(v))),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const eu0=Math.random().toString(36).slice(2,9),KS='casa:'+cf.slug+':sala';
/* a sala vem no endereço (#sala=...), fica só neste separador e sai da barra */
const mh=location.hash.match(/sala=([\w-]{16,40})/);if(mh){tryd(()=>sessionStorage.setItem(KS,mh[1]));history.replaceState(null,'',location.pathname+location.search)}
let sala=mh?mh[1]:tryd(()=>sessionStorage.getItem(KS),null);
const nova=()=>{const a=new Uint8Array(15);crypto.getRandomValues(a);return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_')};
const K=()=>'casa:'+cf.slug+':'+(sala?sala.slice(0,8):'loja');let st=le(K(),null)||{ped:{},res:{},menu:{},loja:{},gps:{}};const ouv=[];
const avisa=(t,o,fora)=>ouv.forEach(f=>tryd(()=>f(t,o,fora)));
/* ---- junta duas versões: ganha a mais nova ---- */
const junta=(t,o)=>{if(!st[t]||!o||typeof o.id!=='string')return false;const a=st[t][o.id];if(a&&a.u>=o.u)return false;st[t][o.id]=o;return true};
const limpa=o=>{const s=JSON.stringify(o);return s.length>9000?null:JSON.parse(s.replace(/[<>]/g,''))};
/* ---- conferir: digo o que tenho, os outros mandam só o que me falta ---- */
const rec=k=>Object.values(st[k]).sort((a,b)=>b.u-a.u).slice(0,30),ola=c=>{const v={};for(const k in st){v[k]={};rec(k).forEach(o=>v[k][o.id]=o.u)}manda({t:'ola',q:cf.papel,c,v})};
/* ---- correio entre separadores ---- */
const bc=tryd(()=>new BroadcastChannel('casa-'+cf.slug),null);if(bc)bc.onmessage=e=>e.data.s===(sala||'')&&chega(e.data.m,true);
const vistos=new Set;
function chega(m){if(!m||m.de===eu0||vistos.has(m.n))return;vistos.add(m.n);if(vistos.size>400)vistos.delete(vistos.values().next().value);
 if(m.t==='ola'){if(!m.c)avisa('ola',m,true);const c={},v=m.v||{};let n=0;for(const k in st){c[k]=rec(k).filter(o=>!(v[k]&&v[k][o.id]>=o.u));n+=c[k].length}if(n)manda({t:'tudo',o:c});return}
 if(m.t==='tudo'){let n=0;for(const k in m.o||{})for(const x of m.o[k]||[]){const y=limpa(x);if(y&&junta(k,y))n++}if(n){gr(K(),st);avisa('tudo',null,true)}return}
 const o=limpa(m.o);if(o&&junta(m.t,o)){gr(K(),st);avisa(m.t,o,true)}}
function manda(m){m.de=eu0;m.n=eu0+Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(bc)tryd(()=>bc.postMessage({s:sala||'',m}));redes.forEach(r=>r.envia(m))}
/* ---- rede: MQTT mínimo sobre WebSocket, duas centrais ao mesmo tempo, corpo em AES-GCM ---- */
const enc=new TextEncoder,dec=new TextDecoder;let redes=[],chave,topico;
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]},pac=(h,b)=>{const L=[];let n=b.length;do{let d=n%128;n=Math.floor(n/128);L.push(n?d|128:d)}while(n);return new Uint8Array([h,...L,...b])};
function rede(url){let w=null,ok=false,tp=0,es=900,fila=[],fim=false,vi=0,tr=0;
 const cai=x=>{if(x!==w)return;w=null;x.onopen=x.onmessage=x.onclose=x.onerror=null;tryd(()=>x.close());const era=ok;ok=false;clearInterval(tp);if(era)avisa('rede',estado(),true);if(!fim){clearTimeout(tr);tr=setTimeout(abre,es=Math.min(es*1.5,6000))}};
 const vivo=()=>{if(!w){if(!fim){clearTimeout(tr);es=900;abre()}return}if(!ok)return;const x=w,d=Date.now();tryd(()=>x.send(new Uint8Array([0xc0,0])));setTimeout(()=>{if(x===w&&vi<d)cai(x)},8000)};
 const abre=()=>{if(fim||w)return;w=tryd(()=>new WebSocket(url,'mqtt'),null);if(!w){tr=setTimeout(abre,4000);return}w.binaryType='arraybuffer';const eu1=w;setTimeout(()=>{if(!ok&&w===eu1&&!fim)cai(eu1)},14000);let buf=new Uint8Array(0);
  w.onopen=()=>w.send(pac(0x10,[...str('MQTT'),4,2,0,40,...str('casa'+Math.random().toString(36).slice(2,12))]));
  w.onmessage=async e=>{vi=Date.now();const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;for(;;){if(buf.length<2)return;let n=0,mu=1,i=1,d;do{if(i>=buf.length)return;d=buf[i++];n+=(d&127)*mu;mu*=128}while(d&128);if(buf.length<i+n)return;const h=buf[0]>>4,c=buf.slice(i,i+n);buf=buf.slice(i+n);
   if(h===2&&c[1]===0)w.send(pac(0x82,[0,1,...str(topico),0]));else if(h===9){ok=true;es=900;clearInterval(tp);tp=setInterval(vivo,12000);fila.splice(0).forEach(envia);ola(0);avisa('rede',estado(),true)}else if(h===3){const t=c[0]*256+c[1],b=c.slice(2+t);tryd(()=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},chave,b.slice(12)).then(x=>chega(JSON.parse(dec.decode(x)))).catch(()=>0))}}};
  w.onclose=()=>cai(eu1)};
 const envia=async m=>{if(!ok){if(m.t!=='ola'&&fila.length<20)fila.push(m);return}const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},chave,enc.encode(JSON.stringify(m))));tryd(()=>w.send(pac(0x30,[...str(topico),...iv,...x])))};
 abre();return{envia,ok:()=>ok,vivo,fecha(){fim=true;clearTimeout(tr);w&&cai(w)}}}
const estado=()=>redes.some(r=>r.ok());
async function liga(){if(!sala||!window.crypto||!crypto.subtle||!window.WebSocket)return;const h=await crypto.subtle.digest('SHA-256',enc.encode('t'+sala));topico='gbs/casa/'+hex(h).slice(0,32);chave=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('k'+sala)),'AES-GCM',false,['encrypt','decrypt']);redes=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'].map(rede)}
if(sala)liga();setInterval(()=>{if(sala&&!document.hidden&&estado())ola(1)},8000);addEventListener('visibilitychange',()=>{if(sala&&!document.hidden){redes.forEach(r=>r.vivo());if(estado())ola(1)}});addEventListener('online',()=>redes.forEach(r=>r.vivo()));
/* ---- o cliente ---- */
const KE='casa:'+cf.slug+':eu',eu=Object.assign({nome:'',tel:'',ruas:[],ped:[],res:[],fav:[]},le(KE,{}));const guarda=o=>{Object.assign(eu,o);gr(KE,eu)};
const mt=n=>String(n).replace(/\B(?=(\d{3})+$)/,'.')+' MT',hora=t=>new Date(t).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}),MS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SD=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],dia=d=>{const x=new Date(d+'T12:00');return`${SD[x.getDay()]}, ${x.getDate()} de ${MS[x.getMonth()]}`};
const ET={e:[['Pedido enviado','A loja ainda vai confirmar'],['Pedido aceite','A loja já viu e confirmou'],['Na cozinha','Está a ser feito agora'],['Pronto','Embalado, à espera do estafeta'],['Já saiu','O estafeta vai a caminho'],['Entregue','Bom apetite']],l:[['Pedido enviado','A loja ainda vai confirmar'],['Pedido aceite','A loja já viu e confirmou'],['Na cozinha','Está a ser feito agora'],['Pronto','Podes vir buscar'],null,['Levantado','Bom apetite']]};
const segue=p=>{let e=p.e+1;while(e<6&&!ET[p.m][e])e++;return Math.min(e,5)};
return{cf,st:()=>st,eu,guarda,mt,hora,dia,ET,segue,nova,sala:()=>sala,ligado:estado,
 on:f=>ouv.push(f),
 poe(t,o){o.u=Math.max(Date.now(),(st[t][o.id]?.u||0)+1);st[t][o.id]=o;gr(K(),st);manda({t,o});avisa(t,o,false);return o},
 passa(id,e){const p=st.ped[id];if(!p)return;const q=JSON.parse(JSON.stringify(p));q.e=e;q.h=q.h||{};q.h[e]=Date.now();return this.poe('ped',q)},
 num(){let n;do n=(cf.pre||'P')+(100+Math.floor(Math.random()*900));while(st.ped[n]||st.res[n]);return n},
 abreSala(){if(!sala){const velho=st;sala=nova();tryd(()=>sessionStorage.setItem(KS,sala));st=velho;gr(K(),st);liga()}return sala},
 fechaSala(){tryd(()=>sessionStorage.removeItem(KS));redes.forEach(r=>r.fecha());redes=[];sala=null;st=le(K(),null)||{ped:{},res:{},menu:{},loja:{},gps:{}}},
 link(p){const u=new URL(p,location.href);u.hash=sala?'sala='+sala:'';return u.href},
 esquece(){tryd(()=>localStorage.removeItem(KE));Object.assign(eu,{nome:'',tel:'',ruas:[],ped:[],res:[],fav:[]})},
 limpaLoja(){st={ped:{},res:{},menu:{},loja:{},gps:{}};gr(K(),st)}}
})(JSON.parse(document.getElementById('casa').textContent));
