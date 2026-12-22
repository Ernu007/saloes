(function(){
  "use strict";

  var checkboxes = document.querySelectorAll(".combo-board input[type=checkbox]");
  var listEl = document.getElementById("combo-list");
  var totalEl = document.getElementById("combo-total");
  var noteEl = document.getElementById("combo-note");
  var ctaEl = document.getElementById("combo-cta");
  var BASE_WA = "https://wa.me/258855474936?text=";

  function render(){
    var chosen = [];
    var known = 0;
    var hasUnknown = false;
    checkboxes.forEach(function(cb){
      if(cb.checked){
        var price = parseInt(cb.getAttribute("data-price"), 10) || 0;
        chosen.push({label: cb.value, price: price});
        known += price;
        if(price === 0) hasUnknown = true;
      }
    });

    if(!chosen.length){
      listEl.innerHTML = '<span class="combo-empty">O teu combo aparece aqui assim que escolheres um item.</span>';
      totalEl.textContent = "0 MT";
      noteEl.textContent = "Escolhe itens para montar o teu combo.";
      ctaEl.href = BASE_WA + encodeURIComponent("Ola Emporio Cafe, quero pedir um combo.");
      return;
    }

    listEl.innerHTML = chosen.map(function(c){
      return '<span class="combo-pill">' + c.label.replace(/</g,"&lt;") + '</span>';
    }).join("");

    totalEl.textContent = known + " MT";
    noteEl.textContent = hasUnknown
      ? "Inclui itens a confirmar no WhatsApp."
      : "Valor da promocao de pizza incluida.";

    var lines = chosen.map(function(c){ return "- " + c.label; }).join("\n");
    var msg = "Ola Emporio Cafe, quero pedir este combo:\n" + lines + "\nTotal conhecido: " + known + " MT (itens sem preco fixo a confirmar).";
    ctaEl.href = BASE_WA + encodeURIComponent(msg);
  }

  checkboxes.forEach(function(cb){ cb.addEventListener("change", render); });
  render();

  // bento click scrolls to the matching combo group and highlights it
  document.querySelectorAll(".bento-cell").forEach(function(cell){
    cell.addEventListener("click", function(e){
      var cat = cell.getAttribute("data-cat");
      var target = document.querySelector('.combo-group[data-cat="' + cat + '"]');
      if(target){
        e.preventDefault();
        document.getElementById("combo").scrollIntoView({behavior: "smooth", block: "start"});
        target.classList.add("is-highlight");
        setTimeout(function(){ target.classList.remove("is-highlight"); }, 1600);
      }
    });
  });
})();
