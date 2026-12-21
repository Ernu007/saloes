(()=>{
const NUM='258847448818';
const TABELA=[['Unhas de gel','750MT'],['Overlay com gelish','500MT'],['Overlay com pó a cor','400MT'],['Pedicure com gelish','500MT'],['Manicure com gelish','400MT']];
const D={
  seg:{promo:false,title:'Dia normal',txt:'Serviços ao preço de tabela.'},
  ter:{promo:false,title:'Dia normal',txt:'Serviços ao preço de tabela.'},
  qua:{promo:true,title:'Promoção das quartas',txt:'Só às quartas feiras: pintar gelish e unhas acrílicas com desconto.'},
  qui:{promo:false,title:'Dia normal',txt:'Serviços ao preço de tabela.'},
  sex:{promo:false,title:'Dia normal',txt:'Serviços ao preço de tabela.'},
  sab:{promo:false,title:'Dia normal',txt:'Serviços ao preço de tabela.'},
  dom:{promo:false,title:'Horário a confirmar',txt:'Fala connosco pelo WhatsApp para confirmar se abrimos neste dia.'}
};
const days=[...document.querySelectorAll('.day')],info=document.getElementById('dinfo'),go=document.getElementById('go'),bt=document.getElementById('bt');

function tblHtml(){
  return '<ul class="tbl">'+TABELA.map(r=>'<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>').join('')+'</ul>';
}
function promoHtml(){
  return '<ul class="tbl"><li><span>Pintar gelish</span><b>200MT</b></li><li><span>Unhas acrílicas</span><b>600MT</b></li></ul>';
}

function pick(k){
  days.forEach(d=>d.setAttribute('aria-pressed', d.dataset.k===k ? 'true':'false'));
  const d=D[k];
  info.innerHTML='<p class="tag">'+(d.promo?'Promoção':'Tabela')+'</p><h3>'+d.title+'</h3><p>'+d.txt+'</p>'+(d.promo?promoHtml():tblHtml());
  bt.textContent=d.promo?'Marcar na promoção das quartas':'Marcar na tabela normal';
  const msg=d.promo
    ? 'Olá! Vi o site da Top Nail Studio e quero marcar na promoção das quartas (gelish 200MT ou acrílicas 600MT).'
    : 'Olá! Vi o site da Top Nail Studio e quero marcar um horário.';
  go.href='https://wa.me/'+NUM+'?text='+encodeURIComponent(msg);
}
days.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.k)));
pick('qua');
})();
