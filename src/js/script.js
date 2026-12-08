const cart = document.getElementById("cart");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");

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
