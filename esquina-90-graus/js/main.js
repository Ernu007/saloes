(function(){
  "use strict";

  var MODES = {
    cafe: {
      sub: "Café da manhã calmo, à esquina da Avenida Agostinho Neto, para começar o dia com tempo.",
      ctaText: "Reservar mesa",
      ctaMsg: "Ol\u00e1, quero reservar uma mesa de manh\u00e3 na Esquina 90\u00b0"
    },
    bar: {
      sub: "A partir da tarde o bar ganha vida: cocktails trabalhados no balc\u00e3o e karaoke todas as noites.",
      ctaText: "Reservar mesa no bar",
      ctaMsg: "Ol\u00e1, quero reservar uma mesa no bar com karaoke da Esquina 90\u00b0"
    },
    sushi: {
      sub: "Pe\u00e7a o menu de sushi directamente pelo WhatsApp e combine a sua mesa com anteced\u00eancia.",
      ctaText: "Pedir menu de sushi",
      ctaMsg: "Ol\u00e1, quero conhecer o menu de sushi da Esquina 90\u00b0"
    },
    vip: {
      sub: "A Sala VIP \u00e9 reserv\u00e1vel para encontros que pedem privacidade e bom gosto.",
      ctaText: "Reservar Sala VIP",
      ctaMsg: "Ol\u00e1, quero reservar a Sala VIP da Esquina 90\u00b0"
    }
  };

  function setMode(mode){
    var hero = document.querySelector(".hero");
    if(!hero) return;
    hero.setAttribute("data-mode", mode);

    document.querySelectorAll(".modeselect__btn").forEach(function(btn){
      var active = btn.getAttribute("data-mode") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".hero__panel-art").forEach(function(panel){
      panel.classList.toggle("is-on", panel.classList.contains("hero__panel-art--" + mode));
    });

    var data = MODES[mode];
    if(!data) return;
    var sub = document.querySelector("[data-text]");
    if(sub) sub.textContent = data.sub;
    var cta = document.querySelector("[data-cta]");
    if(cta){
      cta.textContent = data.ctaText;
      cta.href = "https://wa.me/258864001212?text=" + encodeURIComponent(data.ctaMsg);
    }
  }

  document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".modeselect__btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        setMode(btn.getAttribute("data-mode"));
      });
    });
  });
})();
