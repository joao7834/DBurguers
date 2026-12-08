const products = [
  [
    "Classic Burger",
    "Pão brioche, carne artesanal e cheddar.",
    "src/assets/classic.png",
    "hamburguer",
    25.9,
  ],
  [
    "Batata Suprema",
    "Batatas crocantes com molho especial.",
    "src/assets/batata.png",
    "acompanhamento",
    18.9,
  ],
];

const cart = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const catalogo = document.getElementById("catalogo");

const cartProducts = [];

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
      cartProducts.push(product);
      renderCart();
    });

    cardBody.append(title, paragraph, priceElement, buyButton);
    card.append(imageElement, cardBody);
    catalogo.append(card);
  });
}

function renderCart() {
  cartItems.innerHTML = "";

  const total = cartProducts.reduce((acc, product) => {
    return acc + product[4];
  }, 0);

  cartProducts.forEach((product, index) => {
    const [name, , , , price] = product;

    const nameCart = document.createElement("h3");
    const priceCart = document.createElement("span");
    const rmvButton = document.createElement("button");

    nameCart.textContent = name;
    priceCart.textContent = `R$ ${price.toFixed(2).replace(".", ",")}`;

    rmvButton.classList.add("btn", "btn-outline-danger", "btn-sm");
    rmvButton.textContent = "Remover";

    rmvButton.addEventListener("click", () => {
      cartProducts.splice(index, 1);
      renderCart();
    });

    cartItems.append(nameCart, priceCart, rmvButton);
  });

  const totalCart = document.createElement("h3");
  totalCart.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
  cartItems.append(totalCart);
}

renderProducts(products);
