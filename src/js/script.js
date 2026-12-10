const products = [
  [
    "D'BURGUERS MARCANTE",
    "Pão de brioche, 1 hamburguer 100g, queijo cheddar, tomate e cebola roxa, maionese.",
    "src/assets/classic.png",
    "hamburguer",
    23.9,
  ],
  [
    "D'Burguer's 01",
    "Pão de brioche, 1 hamburguer 100g, queijo prato, maionese especial, cebola roxa, alface e tomate.",
    "src/assets/01.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's 02",
    "Pão de brioche, 2 hambúrgueres 100g, queijo prato, bacon, ovo, maionese especial, cebola roxa, alface e tomate.",
    "src/assets/02.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's 03",
    "Pão de brioche, 3 hambúrguer 100g, queijo prato, maionese especial, bacon, ovo, cebola roxa, alface e tomate.",
    "src/assets/03.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Duplo Bacon",
    "Pão de brioche, 2 hamburguer 100g, queijo cheddar, bacon em dobro e maionese especial.",
    "src/assets/DB.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Tradicional",
    "Pão de brioche, 1 hamburguer 100g, queijo prato, ovo, maionese especial, cebola roxa, alface e tomate.",
    "src/assets/TD.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's 01 Turbinado",
    "Pão de brioche, 1 hamburguer 100g, queijo prato, ovo, bacon, cebola, alface, tomate e maionese D'Burguers.",
    "src/assets/01.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Costela",
    "Pão de brioche, 1 hamburguer 100g de costela, queijo prato, bacon, ovo, maionese especial, alface e tomate.",
    "src/assets/Cs.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Costelão",
    "Pão de brioche, 2 hamburgueres 100g, queijo prato, bacon, ovo, maionese especial, cebola roxa, alface e tomate.",
    "src/assets/CT.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Kids",
    "Pão de brioche, 1 hamburguer 100g, queijo prato.",
    "src/assets/KD.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Frango",
    "Pão de brioche, 1 hamburguer de frango, queijo cheddar, maionese D'Burguers, bacon, ovo, alface, tomate e cebola.",
    "src/assets/FR.png",
    "hamburguer",
    25.9,
  ],
  [
    "D'Burguer's Frango C/Catupiry",
    "Pão de brioche, 1 hamburguer de frango, queijo cheddar, catupiry, maionese D'Burguers, bacon, ovo, alface, tomate e cebola.",
    "src/assets/FC.png",
    "hamburguer",
    25.9,
  ],
];
const cart = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const catalogo = document.getElementById("catalogo");
const searchBar = document.getElementById("searchText");
const catFilter = document.getElementById("categoryFilter");

const cartProducts = [
  [products[0], 2],
  [products[1], 1],
];

openCart.addEventListener("click", () => {
  cart.classList.toggle("hidden");
});

closeCart.addEventListener("click", () => {
  cart.classList.add("hidden");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    cart.classList.add("hidden");
  }
});

function renderProducts(lista) {
  catalogo.innerHTML = "";

  lista.forEach((product) => {
    const [name, description, image, category, price] = product;
    const card = document.createElement("article");
    const cardBody = document.createElement("div");
    const title = document.createElement("h3");
    const paragraph = document.createElement("p");
    const priceElement = document.createElement("span");
    const imageElement = document.createElement("img");
    const buyButton = document.createElement("button");

    card.classList.add("card", "product-card", "h-100");
    cardBody.classList.add("card-body");
    imageElement.classList.add("card-img-top", "product-image");
    title.classList.add("card-title");
    paragraph.classList.add("card-text");
    priceElement.classList.add("product-price", "fw-bold");
    buyButton.classList.add("btn", "btn-warning", "w-100");

    title.textContent = name;
    paragraph.textContent = description;
    priceElement.textContent = `R$ ${price.toFixed(2).replace(".", ",")}`;
    imageElement.src = image;
    imageElement.alt = name;
    buyButton.textContent = "Adicionar ao carrinho";

    buyButton.addEventListener("click", () => {
      const eProduct = cartProducts.find((item) => {
        return item[0][0] === product[0];
      });

      if (eProduct) {
        eProduct[1]++;
      } else {
        cartProducts.push([product, 1]);
      }
      renderCart();
    });

    cardBody.append(title, paragraph, priceElement, buyButton);
    card.append(imageElement, cardBody);
    const column = document.createElement("div");
    column.classList.add("col");
    column.append(card);
    catalogo.append(column);
  });
}

searchBar.addEventListener("input", filterProducts);
catFilter.addEventListener("change", filterProducts);

function filterCategory(lista) {
  const category = catFilter.value;
  if (category === "todos") {
    return lista;
  }
  return lista.filter((product) => {
    return product[3] === category;
  });
}

function filterProducts() {
  const value = searchBar.value.toLowerCase().trim();
  const searchProducts = products.filter((product) => {
    return (
      product[0].toLowerCase().includes(value) ||
      product[1].toLowerCase().includes(value)
    );
  });
  const filterProducts = filterCategory(searchProducts);
  if (filterProducts.length === 0) {
    catalogo.innerHTML = `<h3 style='color: silver';> Produto não encontrado </h3>`;
  } else {
    renderProducts(filterProducts);
  }
}
function renderCart() {
  cartItems.innerHTML = "";

  const total = cartProducts.reduce((acc, item) => {
    return acc + item[0][4] * item[1]; //preco * quantidade
  }, 0);

  cartProducts.forEach((product, index) => {
    const [name, , , , price] = product[0];
    const quantity = product[1];
    const subT = quantity * price;

    const nameCart = document.createElement("h3");
    const priceCart = document.createElement("span");
    const quantCart = document.createElement("span");
    const subTotal = document.createElement("span");
    const rmvButton = document.createElement("button");
    const upButton = document.createElement("button");
    const dwnButton = document.createElement("button");

    nameCart.textContent = name;
    priceCart.textContent = `Preço p/Unidade: R$ ${price.toFixed(2).replace(".", ",")}`;

    rmvButton.classList.add("btn", "btn-outline-danger", "btn-sm");
    rmvButton.textContent = "Remover";

    rmvButton.addEventListener("click", () => {
      cartProducts.splice(index, 1);
      renderCart();
    });

    upButton.classList.add("btn", "btn-outline-success", "btn-sm");
    upButton.textContent = "+";

    upButton.addEventListener("click", () => {
      product[1]++;
      renderCart();
    });

    dwnButton.classList.add("btn", "btn-outline-secondary", "btn-sm");
    dwnButton.textContent = "-";

    dwnButton.addEventListener("click", () => {
      if (product[1] > 1) {
        product[1]--;
      } else {
        cartProducts.splice(index, 1);
      }
      renderCart();
    });

    quantCart.textContent = `Quantidade: ${quantity}`;
    subTotal.textContent = `Subtotal: R$ ${subT.toFixed(2).replace(".", ",")}`;
    cartItems.append(
      nameCart,
      priceCart,
      quantCart,
      subTotal,
      upButton,
      dwnButton,
      rmvButton,
    );
  });

  const totalCart = document.createElement("h3");
  totalCart.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
  cartItems.append(totalCart);
}

renderProducts(products);
renderCart();
