
// ==================================
// GALAXY BAKERY - PRODUCT DATABASE
// ==================================

const products = [
    {
        id: 1,
        name: "Chocolate Cake",
        price: 550,
        description: "Rich and delicious chocolate cake.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        id: 2,
        name: "Strawberry Cake",
        price: 650,
        description: "Fresh strawberry cream cake.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600"
    },
    {
        id: 3,
        name: "Cupcakes",
        price: 80,
        description: "Soft and creamy cupcakes.",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600"
    },
    {
        id: 4,
        name: "Croissant",
        price: 90,
        description: "Fresh and buttery croissants.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600"
    },
    {
        id: 5,
        name: "Donuts",
        price: 70,
        description: "Sweet and colourful donuts.",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
    },
    {
        id: 6,
        name: "Cookies",
        price: 120,
        description: "Crunchy and tasty cookies.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
    }
];

// ==================================
// DISPLAY PRODUCTS
// ==================================

const productGrid = document.getElementById("productGrid");

products.forEach(product => {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="product-bottom">

                <span class="product-price">
                    ₹${product.price}
                </span>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    + Add
                </button>

            </div>
        </div>
    `;

    productGrid.appendChild(card);
});

// ==================================
// SHOPPING CART
// ==================================

let cart = [];

function addToCart(id) {

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {

        const product = products.find(item => item.id === id);

        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// ==================================
// CHANGE QUANTITY
// ==================================

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// ==================================
// REMOVE PRODUCT
// ==================================

function removeProduct(id) {

    cart = cart.filter(product => product.id !== id);

    updateCart();
}

// ==================================
// UPDATE CART AND TOTAL
// ==================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add some delicious treats!
            </p>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>₹${item.price} × ${item.quantity}
                    = ₹${item.price * item.quantity}</p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <button class="remove-button"
                    onclick="removeProduct(${item.id})">
                    Remove
                </button>

            </div>

        `).join("");
    }

    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    cartTotal.textContent = "₹" + total;
}

// ==================================
// WHATSAPP ORDER SYSTEM
// ==================================

document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const address = document.getElementById("customerAddress").value.trim();

    const note = document.getElementById("orderNote").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    let message = `Hello Galaxy Bakery! I want to place an order.

Customer Name: ${name}
Customer Phone: ${phone}

My Order:

`;

    cart.forEach(item => {

        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;

    });

    message += `
Total Amount: ₹${total}

Delivery Address: ${address}

Special Instructions: ${note || "None"}

Please confirm my order. Thank you!`;

    // REPLACE THIS WITH THE BAKERY OWNER'S WHATSAPP NUMBER
    const bakeryNumber = "7046723174"

    const whatsappURL =
        `https://wa.me/${bakeryNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
