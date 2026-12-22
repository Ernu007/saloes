(function(){
  "use strict";

  var DISHES = {
    mushroom: {
      name: "Mushroom Butter Steak",
      img: "assets/bliss-mushroom-butter-steak.webp",
      desc: "Carne grelhada com molho de cogumelo e mozzarella derretida, a sandes de assinatura mais pedida pelos clientes da Bliss.",
      ingredients: [
        { label: "Carne grelhada", x: 50, y: 62 },
        { label: "Molho de cogumelo", x: 30, y: 40 },
        { label: "Mozzarella derretida", x: 68, y: 34 },
        { label: "P\u00e3o artesanal", x: 50, y: 82 }
      ]
    },
    eggs: {
      name: "Scrambled Eggs",
      img: "assets/bliss-scrambled-eggs.webp",
      desc: "Ovos mexidos, mozzarella, queijo creme e r\u00facula, a op\u00e7\u00e3o favorita para o pequeno-almo\u00e7o na Bliss.",
      ingredients: [
        { label: "Ovos mexidos", x: 48, y: 55 },
        { label: "Mozzarella", x: 68, y: 38 },
        { label: "Queijo creme", x: 30, y: 36 },
        { label: "R\u00facula fresca", x: 50, y: 78 }
      ]
    },
    chicken: {
      name: "Chicken Supreme",
      img: "assets/bliss-chicken-supreme.webp",
      desc: "Peito de frango grelhado, mozzarella, fiambre e r\u00facula, servida com batata frita. Esta ficha t\u00e9cnica j\u00e1 vem desenhada pela pr\u00f3pria Bliss na foto original.",
      skipMarkers: true,
      ingredients: [
        { label: "Peito de frango grelhado" },
        { label: "Mozzarella" },
        { label: "Fiambre" },
        { label: "R\u00facula" },
        { label: "Batata frita (acompanhamento)" }
      ]
    },
    shawarma: {
      name: "Shawarma de Carne Combo",
      img: "assets/bliss-shawarma-combo.webp",
      desc: "O sabor do M\u00e9dio Oriente: rolinhos de shawarma, batata frita, molhos da casa e bebida.",
      ingredients: [
        { label: "Rolinhos de shawarma", x: 36, y: 46 },
        { label: "Batata frita", x: 62, y: 62 },
        { label: "Molhos da casa", x: 30, y: 72 },
        { label: "Coca-Cola gelada", x: 82, y: 36 }
      ]
    },
    salmon: {
      name: "Salmon Crisp",
      img: "assets/bliss-salmon-crisp.webp",
      desc: "Sandes grelhada de salm\u00e3o fumado, queijo creme, pepino e r\u00facula, o post mais popular da Bliss.",
      ingredients: [
        { label: "Salm\u00e3o fumado grelhado", x: 50, y: 48 },
        { label: "Queijo creme", x: 30, y: 36 },
        { label: "Pepino fresco", x: 70, y: 38 },
        { label: "R\u00facula", x: 50, y: 78 }
      ]
    }
  };

  function renderDish(key){
    var dish = DISHES[key];
    if(!dish) return;

    document.querySelectorAll(".diagram__tab").forEach(function(tab){
      var active = tab.getAttribute("data-dish") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    var img = document.getElementById("diagramImg");
    img.src = dish.img;
    img.alt = "Ficha t\u00e9cnica visual da sandes " + dish.name;

    document.getElementById("diagramName").textContent = dish.name;
    document.getElementById("diagramDesc").textContent = dish.desc;

    var list = document.getElementById("diagramList");
    list.innerHTML = "";
    dish.ingredients.forEach(function(ing){
      var li = document.createElement("li");
      li.textContent = ing.label;
      list.appendChild(li);
    });

    var labels = document.getElementById("diagramLabels");
    labels.innerHTML = "";
    if(dish.skipMarkers){
      var note = document.createElement("div");
      note.className = "diagram__native-note";
      note.textContent = "Setas originais da Bliss, publicadas no pr\u00f3prio post.";
      labels.appendChild(note);
    }
    (dish.skipMarkers ? [] : dish.ingredients).forEach(function(ing){
      var dot = document.createElement("div");
      dot.className = "diagram__dot";
      dot.style.left = ing.x + "%";
      dot.style.top = ing.y + "%";
      labels.appendChild(dot);

      var tag = document.createElement("div");
      tag.className = "diagram__tag";
      tag.style.left = ing.x + "%";
      tag.style.top = ing.y + "%";
      tag.textContent = ing.label;
      labels.appendChild(tag);
    });

    var cta = document.getElementById("diagramCta");
    cta.href = "https://wa.me/258855925555?text=" + encodeURIComponent("Ol\u00e1, quero pedir a sandes " + dish.name + " na Bliss Resto-Caf\u00e9");
  }

  document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".diagram__tab").forEach(function(tab){
      tab.addEventListener("click", function(){
        renderDish(tab.getAttribute("data-dish"));
      });
    });
    renderDish("mushroom");
  });
})();
