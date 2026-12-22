(function(){
  "use strict";

  var STORES = {
    maputo: {
      name: "Maputo",
      addr: "Av. 25 de Setembro, Nº 1873, Maputo",
      phoneDisplay: "+258 87 855 4433",
      phoneWa: "258878554433",
      maps: "https://www.google.com/maps/search/?api=1&query=Avenida%2025%20de%20Setembro%20N%C2%BA%201873%2C%20Maputo%2C%20Mo%C3%A7ambique"
    },
    matola: {
      name: "Matola",
      addr: "Av. Samora Machel, Nº 1570, Matola N-4",
      phoneDisplay: "+258 84 220 9977",
      phoneWa: "258842209977",
      maps: "https://www.google.com/maps/search/?api=1&query=Avenida%20Samora%20Machel%201570%2C%20Matola%2C%20Mo%C3%A7ambique"
    }
  };

  var waMsg = function(storeName){
    return "Ola Casa de Frango Piri-Piri (" + storeName + "), quero fazer um pedido.";
  };
  var waPromoMsg = function(storeName){
    return "Ola Casa de Frango Piri-Piri (" + storeName + "), quero a promocao do Frango Inteiro com molho e batatas por 499 MT.";
  };

  function applyStore(key){
    var s = STORES[key];
    if(!s) return;
    document.body.setAttribute("data-store", key);
    try{ sessionStorage.setItem("frango-store", key); }catch(e){}

    document.querySelectorAll(".dyn-store-name").forEach(function(el){ el.textContent = s.name; });
    document.querySelectorAll(".dyn-addr").forEach(function(el){ el.textContent = s.addr; });
    document.querySelectorAll(".dyn-maps").forEach(function(el){ el.href = s.maps; });

    var waHref = "https://wa.me/" + s.phoneWa + "?text=" + encodeURIComponent(waMsg(s.name));
    document.querySelectorAll(".dyn-wa").forEach(function(el){ el.href = waHref; });

    var waPromoHref = "https://wa.me/" + s.phoneWa + "?text=" + encodeURIComponent(waPromoMsg(s.name));
    document.querySelectorAll(".dyn-wa-promo").forEach(function(el){ el.href = waPromoHref; });

    document.querySelectorAll(".half").forEach(function(btn){
      var active = btn.getAttribute("data-store") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll(".recap-card").forEach(function(card){
      card.classList.toggle("is-current", card.getAttribute("data-store") === key);
    });
  }

  function init(){
    var saved = "maputo";
    try{
      var s = sessionStorage.getItem("frango-store");
      if(s && STORES[s]) saved = s;
    }catch(e){}

    document.querySelectorAll(".half").forEach(function(btn){
      btn.addEventListener("click", function(){
        applyStore(btn.getAttribute("data-store"));
        var bar = document.getElementById("lojas");
        if(bar) bar.scrollIntoView({behavior: "smooth", block: "start"});
      });
    });

    applyStore(saved);
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  }else{
    init();
  }
})();
