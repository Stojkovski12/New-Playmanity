console.log("✅ store.js loaded");

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

function ready() {
  // Remove button (existing cart items)
  const removeCartItemButtons = document.getElementsByClassName("btn-danger");
  for (let i = 0; i < removeCartItemButtons.length; i++) {
    removeCartItemButtons[i].addEventListener("click", removeCartItem);
  }

  // Quantity change
  const quantityInputs = document.getElementsByClassName("cart-quantity-input");
  for (let i = 0; i < quantityInputs.length; i++) {
    quantityInputs[i].addEventListener("change", quantityChanged);
  }

  // ✅ GUARANTEED: Add-to-cart works even for products loaded from API
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("shop-item-button")) {
      addToCartClicked(e);
    }
  });

  // Purchase
  const buyBtn = document.getElementsByClassName("btn-purchase")[0];
  if (buyBtn) buyBtn.addEventListener("click", purchaseClicked);

  // Load API products into page
  loadProducts();
}

// ===================== API LOAD =====================
async function loadProducts() {
  try {
    const res = await fetch("/api/products");
    const products = await res.json();

    const gamesList = document.getElementById("games-list");
    const consolesList = document.getElementById("consoles-list");

    if (!gamesList || !consolesList) {
      console.warn("❌ Missing #games-list or #consoles-list in store.html");
      return;
    }

    gamesList.innerHTML = "";
    consolesList.innerHTML = "";

    products.forEach((p) => {
      const title = p.title || p.name || "Unknown";
      const priceNum = Number(p.price) || 0;

      const card = document.createElement("div");
      card.className = "shop-item";
      card.innerHTML = `
        <span class="shop-item-title">${title}</span>
        <img class="shop-item-image" src="${p.image}" alt="${title}">
        <div class="shop-item-details">
          <span class="shop-item-price">$${priceNum.toFixed(2)}</span>
          <button class="btn btn-primary shop-item-button" type="button">Додади во Кошничка</button>
        </div>
      `;

      if (p.category === "games") gamesList.appendChild(card);
      if (p.category === "consoles") consolesList.appendChild(card);
    });

    console.log("✅ Rendered products:", products.length);
    console.log("✅ Buttons found:", document.querySelectorAll(".shop-item-button").length);

  } catch (err) {
    console.error("❌ Failed to load products:", err);
    alert("Products API not working!");
  }
}

// ===================== CART LOGIC =====================
function purchaseClicked() {
  alert("Thank you for your purchase");
  const cartItems = document.getElementsByClassName("cart-items")[0];
  while (cartItems && cartItems.hasChildNodes()) {
    cartItems.removeChild(cartItems.firstChild);
  }
  updateCartTotal();
}

function removeCartItem(event) {
  const buttonClicked = event.target;
  buttonClicked.parentElement.parentElement.remove();
  updateCartTotal();
}

function quantityChanged(event) {
  const input = event.target;
  if (isNaN(input.value) || input.value <= 0) input.value = 1;
  updateCartTotal();
}

function addToCartClicked(event) {
  const button = event.target;
  const shopItem = button.closest(".shop-item");
  if (!shopItem) return;

  const title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  const price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;
  const imageSrc = shopItem.getElementsByClassName("shop-item-image")[0].src;

  console.log(`🛒 Added to cart: ${title} | Price: ${price}`);

  addItemToCart(title, price, imageSrc);
  updateCartTotal();
}


function addItemToCart(title, price, imageSrc) {
  const cartItems = document.getElementsByClassName("cart-items")[0];
  const cartItemNames = cartItems.getElementsByClassName("cart-item-title");

  for (let i = 0; i < cartItemNames.length; i++) {
    if (cartItemNames[i].innerText === title) {
      alert("This item is already added to the cart");
      return;
    }
  }

  const cartRow = document.createElement("div");
  cartRow.classList.add("cart-row");
  cartRow.innerHTML = `
    <div class="cart-item cart-column">
      <img class="cart-item-image" src="${imageSrc}" width="100" height="100">
      <span class="cart-item-title">${title}</span>
    </div>
    <span class="cart-price cart-column">${price}</span>
    <div class="cart-quantity cart-column">
      <input class="cart-quantity-input" type="number" value="1">
      <button class="btn btn-danger" type="button">Избриши</button>
    </div>
  `;

  cartItems.appendChild(cartRow);

  // attach listeners for new row
  cartRow.getElementsByClassName("btn-danger")[0].addEventListener("click", removeCartItem);
  cartRow.getElementsByClassName("cart-quantity-input")[0].addEventListener("change", quantityChanged);
}

function updateCartTotal() {
  const cartItemContainer = document.getElementsByClassName("cart-items")[0];
  const cartRows = cartItemContainer.getElementsByClassName("cart-row");

  let total = 0;
  for (let i = 0; i < cartRows.length; i++) {
    const cartRow = cartRows[i];
    const priceElement = cartRow.getElementsByClassName("cart-price")[0];
    const quantityElement = cartRow.getElementsByClassName("cart-quantity-input")[0];

    const price = parseFloat(priceElement.innerText.replace("$", ""));
    const quantity = quantityElement.value;
    total += price * quantity;
  }

  total = Math.round(total * 100) / 100;
  document.getElementsByClassName("cart-total-price")[0].innerText = "$" + total;
}
