const products = [
  { id: 1, name: "Classic T-Shirt", price: 18.99 },
  { id: 2, name: "Running Shoes", price: 54.5 },
  { id: 3, name: "Wireless Earbuds", price: 39.99 },
  { id: 4, name: "Canvas Backpack", price: 29.0 }
];

const deliveryFee = 5;
const cart = new Map();

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const subtotalEl = document.getElementById("subtotal");
const feeEl = document.getElementById("delivery-fee");
const totalEl = document.getElementById("total");
const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");

feeEl.textContent = formatCurrency(deliveryFee);

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  products.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>${formatCurrency(p.price)}</p>
      <button data-id="${p.id}">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productId) {
  cart.set(productId, (cart.get(productId) || 0) + 1);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  if (cart.size === 0) {
    cartItems.textContent = "Your cart is empty.";
  }

  let subtotal = 0;

  cart.forEach((qty, productId) => {
    const product = products.find((p) => p.id === productId);
    const lineTotal = product.price * qty;
    subtotal += lineTotal;

    const line = document.createElement("div");
    line.className = "cart-line";
    line.innerHTML = `
      <span>${product.name} × ${qty}</span>
      <span>${formatCurrency(lineTotal)}</span>
    `;
    cartItems.appendChild(line);
  });

  const total = subtotal + deliveryFee;
  subtotalEl.textContent = formatCurrency(subtotal);
  totalEl.textContent = formatCurrency(total);
}

productList.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    addToCart(Number(e.target.dataset.id));
  }
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (cart.size === 0) {
    orderMessage.textContent = "Add at least one product before placing an order.";
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;

  orderMessage.textContent = `Order placed for ${name}. Payment: ${payment}. We will call ${phone} and deliver to ${address}.`;

  cart.clear();
  renderCart();
  checkoutForm.reset();
});

renderProducts();
renderCart();
