(()=>{
  const D=window.FN;

  // Mecanismo: carimbo dourado da Diva
  const stage=document.getElementById('stampStage'),
        stampGo=document.getElementById('stampGo'),
        stTag=document.getElementById('stTag');
  if(stage&&stampGo){
    stampGo.addEventListener('click',()=>{
      const on=!stage.classList.contains('on');
      stage.classList.toggle('on',on);
      stampGo.setAttribute('aria-pressed',on);
      stampGo.textContent=on?'Tirar o carimbo':'Carimbar este trabalho';
      stTag.textContent=on?'Aprovado pela Diva':'Ainda por carimbar';
    });
  }

  // Precos: selecao de servicos, total ao vivo, WhatsApp pre-escrito
  const items=[...document.querySelectorAll('.pk')],
        go=document.getElementById('go'),
        bt=document.getElementById('bt'),
        chosen=new Set();

  function money(n){return n+'MT'}

  function update(){
    let total=0;
    const names=[];
    chosen.forEach(li=>{
      total+=Number(li.dataset.p);
      names.push(li.dataset.n);
    });
    if(names.length===0){
      bt.textContent='Escolhe um ou mais servicos acima';
      go.textContent='Marcar pelo WhatsApp';
      go.href='https://wa.me/'+D.phone+'?text='+encodeURIComponent('Ola! Vi o vosso site e quero marcar.');
    } else {
      bt.textContent=names.join(' + ')+' = '+money(total);
      go.textContent='Marcar '+money(total)+' pelo WhatsApp';
      const msg='Ola! Vi o vosso site e quero marcar: '+names.join(', ')+'. Total estimado: '+money(total)+'.';
      go.href='https://wa.me/'+D.phone+'?text='+encodeURIComponent(msg);
    }
  }

  items.forEach(btn=>{
    const li=btn.closest('li');
    btn.addEventListener('click',()=>{
      const on=!chosen.has(li);
      if(on) chosen.add(li); else chosen.delete(li);
      btn.setAttribute('aria-pressed',on);
      update();
    });
  });

  update();
})();
