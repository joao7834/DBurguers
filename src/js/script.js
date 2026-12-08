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
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const catalogo = document.getElementById("catalogo");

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
    const title = document.createElement("h3");
    const paragraph = document.createElement("p");
    const priceElement = document.createElement("span");
    const imageElement = document.createElement("img");

    card.classList.add("card");

    title.textContent = name;
    paragraph.textContent = description;
    priceElement.textContent = `R$ ${price.toFixed(2).replace(".", ",")}`;
    imageElement.src = image;
    imageElement.alt = name;

    const buyButton = document.createElement("button");
    buyButton.classList.add("buyButton");
    buyButton.textContent = "Adicionar ao carrinho";

    card.append(imageElement, title, paragraph, priceElement, buyButton);
    catalogo.append(card);
  });
}
renderProducts(products);
