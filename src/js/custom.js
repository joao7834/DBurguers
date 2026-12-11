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

const ingList = document.getElementById("ingredientes");
const burguerPrice = document.getElementById("burguerPrice");
const addCart = document.getElementById("addCart");

const params = new URLSearchParams(window.location.search);
const productID = Number(params.get("id"));
const selectedProduct = products[productID];

if (!selectedProduct) {
  window.location.href = "index.html";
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
    case 0:
      select([
        "Pão de brioche",
        "Hambúrguer bovino 100g",
        "Queijo cheddar",
        "Tomate",
        "Cebola roxa",
        "Maionese",
      ]);
      break;
  }
}

addCart.addEventListener("click", () => {
  const selectIngs = getIngs();
  const finalPrice = updatePrice();

  const burguer = ["D'BURGUERS MARCANTE", selectIngs, finalPrice];
  console.log(burguer);
});

loadIngredients(productID);
renderIngs();
updatePrice();
