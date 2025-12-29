console.log("store.js loaded");

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
} else {
    ready();
}

function ready() {
    // Remove buttons
    const removeCartItemButtons = document.getElementsByClassName("btn-danger");
    for (let i = 0; i < removeCartItemButtons.length; i++) {
        removeCartItemButtons[i].addEventListener("click", removeCartItem);
    }

    // Quantity change
    const quantityInputs = document.getElementsByClassName("cart-quantity-input");
    for (let i = 0; i < quantityInputs.length; i++) {
        quantityInputs[i].addEventListener("change", quantityChanged);
    }

    // Purchase
    const purchaseBtn = document.getElementsByClassName("btn-purchase")[0];
    if (purchaseBtn) {
        purchaseBtn.addEventListener("click", purchaseClicked);
    }

    // ✅ Load products from API
    loadProducts();
}

/* ===================== API PRODUCTS ===================== */

async function loadProducts() {
    try {
        const res = await fetch("/api/products");
        const products = await res.json();

        const gamesList = document.getElementById("games-list");
        const consolesList = document.getElementById("consoles-list");

        if (gamesList) gamesList.innerHTML = "";
        if (consolesList) consolesList.innerHTML = "";

        products.forEach(p => {
            const card = document.createElement("div");
            card.className = "shop-item";
            card.innerHTML = `
                <span class="shop-item-title">${p.title}</span>
                <img class="shop-item-image" src="${p.image}" alt="${p.title}">
                <div class="shop-item-details">
                    <span class="shop-item-price">$${p.price.toFixed(2)}</span>
                    <button class="btn btn-primary shop-item-button" type="button">
                        Додади во Кошничка
                    </button>
                </div>
            `;

            if (p.category === "games" && gamesList) gamesList.appendChild(card);
            if (p.category === "consoles" && consolesList) consolesList.appendChild(card);
        });

        // ✅ Attach cart listeners AFTER render
        const addToCartButtons = document.getElementsByClassName("shop-item-button");
        console.log("Buttons found:", addToCartButtons.length);

        for (let i = 0; i < addToCartButtons.length; i++) {
            addToCartButtons[i].addEventListener("click", addToCartClicked);
        }

    } catch (err) {
        console.error("❌ API error:", err);
        alert("Products API not working!");
    }
}

/* ===================== CART LOGIC ===================== */

function purchaseClicked() {
    alert("Thank you for your purchase!");
    const cartItems = document.getElementsByClassName("cart-items")[0];
    while (cartItems.firstChild) {
        cartItems.removeChild(cartItems.firstChild);
    }
    updateCartTotal();
}

function removeCartItem(event) {
    event.target.parentElement.parentElement.remove();
    updateCartTotal();
}

function quantityChanged(event) {
    const input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1;
    }
    updateCartTotal();
}

function addToCartClicked(event) {
    const button = event.target;
    const shopItem = button.parentElement.parentElement;

    const title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
    const price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;
    const imageSrc = shopItem.getElementsByClassName("shop-item-image")[0].src;

    // ✅ CONSOLE PROOF (IMPORTANT FOR API PROJECT)
    console.log("🛒 Added to cart:", {
        title,
        price,
        imageSrc
    });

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

    cartRow.getElementsByClassName("btn-danger")[0]
        .addEventListener("click", removeCartItem);

    cartRow.getElementsByClassName("cart-quantity-input")[0]
        .addEventListener("change", quantityChanged);
}

function updateCartTotal() {
    const cartRows = document.getElementsByClassName("cart-row");
    let total = 0;

    for (let i = 0; i < cartRows.length; i++) {
        const priceElement = cartRows[i].getElementsByClassName("cart-price")[0];
        const quantityElement = cartRows[i].getElementsByClassName("cart-quantity-input")[0];
        const price = parseFloat(priceElement.innerText.replace("$", ""));
        const quantity = quantityElement.value;
        total += price * quantity;
    }

    total = Math.round(total * 100) / 100;
    document.getElementsByClassName("cart-total-price")[0].innerText = "$" + total;
}
