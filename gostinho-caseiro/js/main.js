(function(){
  "use strict";

  var SIZE_LABELS = { inteiro: "Frango inteiro", metade: "Metade de frango", dose: "Dose de frango" };

  function isSingle(group){ return group === "size" || group === "molho"; }

  function recalc(){
    var sizeBtn = document.querySelector('.order__opt[data-size].is-active');
    var molhoBtn = document.querySelector('.order__opt[data-molho].is-active');
    var extraBtns = document.querySelectorAll('.order__opt[data-extra].is-active');
    var molhoExtraBtn = document.querySelector('.order__opt[data-molhoextra].is-active');

    var total = sizeBtn ? parseInt(sizeBtn.getAttribute("data-price"), 10) : 0;
    var parts = [ sizeBtn ? SIZE_LABELS[sizeBtn.getAttribute("data-size")] : "Frango inteiro" ];

    var molhoName = molhoBtn ? molhoBtn.getAttribute("data-molho") : "Yummy";
    parts.push("molho " + molhoName);

    extraBtns.forEach(function(btn){
      total += parseInt(btn.getAttribute("data-price"), 10);
      parts.push(btn.getAttribute("data-extra") === "batata" ? "batata extra" : "asinhas");
    });

    if(molhoExtraBtn){
      total += parseInt(molhoExtraBtn.getAttribute("data-price"), 10);
      parts.push("1 molho extra");
    }

    var line = parts.join(", ");
    document.getElementById("orderLine").textContent = line.charAt(0).toUpperCase() + line.slice(1);
    document.getElementById("orderTotal").textContent = total + "MT";

    var msg = "Ol\u00e1, quero fazer este pedido no Gostinho Caseiro: " + line + ". Total: " + total + "MT";
    document.getElementById("orderCta").href = "https://wa.me/258873783504?text=" + encodeURIComponent(msg);
  }

  document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".order__opt").forEach(function(btn){
      btn.addEventListener("click", function(){
        var groupEl = btn.closest("[data-group]");
        var group = groupEl ? groupEl.getAttribute("data-group") : null;

        if(isSingle(group)){
          groupEl.querySelectorAll(".order__opt").forEach(function(sib){ sib.classList.remove("is-active"); });
          btn.classList.add("is-active");
        } else {
          btn.classList.toggle("is-active");
        }
        recalc();
      });
    });
    recalc();
  });
})();
