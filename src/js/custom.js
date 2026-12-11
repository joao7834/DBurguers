const ingredients = [
  ["Pão de brioche", 0, true], //Nome / Preço / Padrão

  ["Hambúrguer bovino 100g", 0, true],
  ["Hambúrguer de costela 100g", 0, false],
  ["Hambúrguer de frango", 0, false],

  ["Queijo cheddar", 0, false],
  ["Queijo prato", 0, false],
  ["Catupiry", 0, false],

  ["Bacon", 3.0, false],
  ["Ovo", 2.0, false],
  ["Alface", 0, false],
  ["Tomate", 0, false],
  ["Cebola roxa", 0, false],
  ["Cebola", 0, false],

  ["Maionese", 0, false],
  ["Maionese especial", 0, false],
  ["Maionese D'Burguers", 0, false],
];

const ingList = document.getElementById("ingdList");
const burguerPrice = document.getElementById("burguerPrice");
const addCart = document.getElementById("addCart");

const params = new URLSearchParams(window.location.search); //API Search Params, utilizada para pegar o parâmetro da url (ID), usando-a para reconhecer o produto - https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams

const idParam = params.get("id"); //Pega id da url
let productID;
if (idParam === null) {
  productID = -1;
} else {
  productID = Number(idParam);
}
const selectedProduct = products[productID];

if (!Number.isInteger(productID) || !selectedProduct) {
  window.location.href = "index.html";
} else {
  const ingredientSection = document.getElementById("ingredientes");
  if (selectedProduct[3] !== "hamburguer") {
    ingredientSection.classList.add("d-none");
  }
  let basePrice = selectedProduct[4];

  const burguerName = document.getElementById("burgerName");
  const burguerDesc = document.getElementById("burgerDesc");
  const burguerImg = document.getElementById("burgerImage");

  burguerName.textContent = selectedProduct[0];
  burguerDesc.textContent = selectedProduct[1];
  burguerImg.src = selectedProduct[2];
  burguerImg.alt = selectedProduct[0];

  function renderIngs() {
    ingList.innerHTML = "";
    ingredients.forEach((ingredient, index) => {
      const ingName = ingredient[0];
      const ingPrice = ingredient[1];
      const label = document.createElement("label");
      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.value = index;
      checkbox.checked = ingredient[2];

      label.textContent = `${ingName} (+ R$ ${ingPrice.toFixed(2)})`;
      label.prepend(checkbox);
      ingList.append(label);

      checkbox.addEventListener("change", () => {
        updatePrice();
      });
    });
  }

  function updatePrice() {
    const extraPrice = ingredients.reduce((total, ingredient, index) => {
      const checkbox = ingList.querySelector(`input[value="${index}"]`);
      if (checkbox.checked && !ingredient[2]) {
        return total + ingredient[1];
      }
      return total;
    }, 0);
    burguerPrice.textContent = `R$ ${(basePrice + extraPrice).toFixed(2).replace(".", ",")}`;
    return basePrice + extraPrice;
  }

  function getIngs() {
    const selectIngs = [];
    ingredients.forEach((ingredient, index) => {
      const checkbox = ingList.querySelector(`input[value="${index}"]`);
      if (checkbox.checked) {
        selectIngs.push(ingredient[0]);
      }
    });
    return selectIngs;
  }

  function loadIngredients(productID) {
    ingredients.forEach((ingredient) => {
      ingredient[2] = false;
    });
    const select = (names) => {
      ingredients.forEach((ingredient) => {
        if (names.includes(ingredient[0])) {
          ingredient[2] = true;
        }
      });
    };

    switch (productID) {
      // COMBOS: não possuem personalização de ingredientes
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
        break;

      // D'BURGUERS MARCANTE
      case 5:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo cheddar",
          "Tomate",
          "Cebola roxa",
          "Maionese D'Burguers",
        ]);
        break;

      // D'BURGUERS 01
      case 6:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo prato",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // D'BURGUERS 02
      case 7:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo prato",
          "Bacon",
          "Ovo",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // D'BURGUERS 03
      case 8:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo prato",
          "Bacon",
          "Ovo",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // DUPLO BACON
      case 9:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo cheddar",
          "Bacon",
          "Maionese especial",
        ]);
        break;

      // TRADICIONAL
      case 10:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo prato",
          "Ovo",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // 01 TURBINADO
      case 11:
        select([
          "Pão de brioche",
          "Hambúrguer bovino 100g",
          "Queijo prato",
          "Ovo",
          "Bacon",
          "Alface",
          "Cebola",
          "Tomate",
          "Maionese D'Burguers",
        ]);
        break;

      // COSTELA +18
      case 12:
        select([
          "Pão de brioche",
          "Hambúrguer de costela 100g",
          "Queijo prato",
          "Bacon",
          "Ovo",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // COSTELÃO
      case 13:
        select([
          "Pão de brioche",
          "Hambúrguer de costela 100g",
          "Queijo prato",
          "Bacon",
          "Ovo",
          "Maionese especial",
          "Cebola roxa",
          "Alface",
          "Tomate",
        ]);
        break;

      // KIDS
      case 14:
        select(["Pão de brioche", "Hambúrguer bovino 100g", "Queijo prato"]);
        break;

      // FRANGO
      case 15:
        select([
          "Pão de brioche",
          "Hambúrguer de frango",
          "Queijo cheddar",
          "Maionese D'Burguers",
          "Bacon",
          "Ovo",
          "Alface",
          "Tomate",
          "Cebola",
        ]);
        break;

      // FRANGO COM CATUPIRY
      case 16:
        select([
          "Pão de brioche",
          "Hambúrguer de frango",
          "Queijo cheddar",
          "Catupiry",
          "Maionese D'Burguers",
          "Bacon",
          "Ovo",
          "Alface",
          "Tomate",
          "Cebola",
        ]);
        break;

      default:
        break;
    }
  }

  addCart.addEventListener("click", () => {
    const selectIngs = getIngs();
    const finalPrice = updatePrice();

    const burguer = [
      productID,
      selectedProduct[0],
      selectedProduct[2],
      selectIngs,
      finalPrice,
      1,
    ];
    const cart = loadCart();
    cart.push(burguer);
    saveCart(cart);

    window.location.href = "index.html";
  });

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart)); //Armazena o conteúdo do carrinho "cart" em uma string json local, dentro do local storage - https://www.w3schools.com/jsref/prop_win_localstorage.asp
  }

  function loadCart() {
    return JSON.parse(localStorage.getItem("cart")) || []; //Capta o json, dentro do local storage, e o transforma em uma estrutura js, ao invés de uma string. || [] indica que o carrinho começará vazio, ao invés de null - https://www.w3schools.com/jsref/prop_win_localstorage.asp
  }

  loadIngredients(productID);
  renderIngs();
  updatePrice();
}
