const cart = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const catalogo = document.getElementById("catalogo");
const searchBar = document.getElementById("searchText");
const catFilter = document.getElementById("categoryFilter");
const checkButton = document.getElementById("checkoutButton");

let cartProducts = loadCart(); //Pega os itens do local storage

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
      const idProduct = products.indexOf(product);
      window.location.href = `customize.html?id=${idProduct}`; //Usando window location para compartilhar dados entre páginas - https://www.w3schools.com/jsref/obj_location.asp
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
    return acc + item[4] * item[5]; //preco * quantidade
  }, 0);

  cartProducts.forEach((product, index) => {
    const [productID, name, image, ingredients, price, quantity] = product;
    const subT = quantity * price;

    const nameCart = document.createElement("h3");
    const priceCart = document.createElement("span");
    const quantCart = document.createElement("span");
    const ingredientCart = document.createElement("p");
    const subTotal = document.createElement("span");
    const rmvButton = document.createElement("button");
    const upButton = document.createElement("button");
    const dwnButton = document.createElement("button");

    nameCart.textContent = name;
    priceCart.textContent = `Preço p/Unidade: R$ ${price.toFixed(2).replace(".", ",")}`; //Deixa as vars float com 2 casas decimais, com "," ao inves de "."

    rmvButton.classList.add("btn", "btn-outline-danger", "btn-sm");
    rmvButton.textContent = "Remover";

    rmvButton.addEventListener("click", () => {
      cartProducts.splice(index, 1);
      saveCart(cartProducts);
      renderCart();
    });

    upButton.classList.add("btn", "btn-outline-success", "btn-sm");
    upButton.textContent = "+";

    upButton.addEventListener("click", () => {
      product[5]++;
      saveCart(cartProducts);
      renderCart();
    });

    dwnButton.classList.add("btn", "btn-outline-secondary", "btn-sm");
    dwnButton.textContent = "-";

    dwnButton.addEventListener("click", () => {
      if (product[5] > 1) {
        product[5]--;
      } else {
        cartProducts.splice(index, 1);
      }
      saveCart(cartProducts);
      renderCart();
    });
    ingredientCart.textContent = ingredients.join(", ");
    quantCart.textContent = `Quantidade: ${quantity}`;
    subTotal.textContent = `Subtotal: R$ ${subT.toFixed(2).replace(".", ",")}`;
    cartItems.append(
      nameCart,
      ingredientCart,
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

function loadCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

checkButton.addEventListener("click", checkout);

function checkout() {
  if (cartProducts.length === 0) {
    alert("Seu carrinho está vazio");
    return;
  }
  let message = "Olá. Gostaria de fazer o seguinte pedido: ";

  cartProducts.forEach((product) => {
    const [productID, name, image, ingredients, price, quantity] = product;
    message = message + `${quantity}x ${name}\n`;
    message = message + `Ingredientes: ${ingredients.join(", ")}\n`;
    message =
      message +
      `Subtotal: ${(price * quantity).toFixed(2).replace(".", ",")}\n\n`;
  });
  const total = cartProducts.reduce((acc, product) => {
    return acc + product[4] * product[5];
  }, 0);
  message = message + `Total: R$ ${total.toFixed(2).replace(".", ",")}`;

  const phone = "5519989487194";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.location.href = url;
}
renderProducts(products);
renderCart();
