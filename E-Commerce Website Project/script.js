document.addEventListener("DOMContentLoaded", function () {

    // 1. Coffee Products
    const products = [
        {
            id: 1,
            name: "Arabica Coffee Beans",
            category: "beans",
            price: 599,
            image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=600",
            description: "Smooth and rich premium Arabica beans."
        },
        {
            id: 2,
            name: "Dark Roast Coffee",
            category: "beans",
            price: 699,
            image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600",
            description: "Bold flavour with a deep roasted aroma."
        },
        {
            id: 3,
            name: "Classic Ground Coffee",
            category: "ground",
            price: 399,
            image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600",
            description: "Perfectly ground for your daily coffee."
        },
        {
            id: 4,
            name: "Espresso Ground Coffee",
            category: "ground",
            price: 499,
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
            description: "Rich espresso flavour in every cup."
        },
        {
            id: 5,
            name: "Instant Classic Coffee",
            category: "instant",
            price: 299,
            image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
            description: "Quick, convenient and delicious coffee."
        },
        {
            id: 6,
            name: "Premium Instant Coffee",
            category: "instant",
            price: 449,
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
            description: "A smooth coffee experience anytime."
        },
        {
            id: 7,
            name: "Coffee Brewing Kit",
            category: "kits",
            price: 1299,
            image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600",
            description: "Everything you need to brew at home."
        },
        {
            id: 8,
            name: "Barista Starter Kit",
            category: "kits",
            price: 1599,
            image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600",
            description: "Create your favourite coffee recipes."
        }
    ];


    // 2. Get HTML Elements
    const productContainer =
        document.getElementById("product-container");

    const searchInput =
        document.getElementById("search-input");

    const categoryFilter =
        document.getElementById("category-filter");

    const sortFilter =
        document.getElementById("sort-filter");

    const cartButton =
        document.getElementById("cart-button");

    const cartOverlay =
        document.getElementById("cart-overlay");

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    // 3. Shopping Cart
    let cart = JSON.parse(localStorage.getItem("coffeeCart")) || [];


    // 4. Display Products
    function displayProducts(productList) {

        productContainer.innerHTML = "";

        if (productList.length === 0) {
            document.getElementById("no-products").hidden = false;
            return;
        }

        document.getElementById("no-products").hidden = true;

        productList.forEach(function (product) {

            const productCard = document.createElement("div");

            productCard.className = "product-card";

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="description">
                    ${product.description}
                </p>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            `;

            productContainer.appendChild(productCard);

        });

    }


    // 5. Search Products
    function filterProducts() {

        const searchValue =
            searchInput.value.toLowerCase();

        const categoryValue =
            categoryFilter.value;

        let filteredProducts = products.filter(function (product) {

            const matchesSearch =
                product.name.toLowerCase().includes(searchValue);

            const matchesCategory =
                categoryValue === "all" ||
                product.category === categoryValue;

            return matchesSearch && matchesCategory;

        });


        // Sort Products
        if (sortFilter.value === "low") {

            filteredProducts.sort(function (a, b) {
                return a.price - b.price;
            });

        }

        else if (sortFilter.value === "high") {

            filteredProducts.sort(function (a, b) {
                return b.price - a.price;
            });

        }

        displayProducts(filteredProducts);

    }


    searchInput.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

    sortFilter.addEventListener("change", filterProducts);


    // 6. Category Selection
    const categoryCards =
        document.querySelectorAll(".category-card");

    categoryCards.forEach(function (category) {

        category.addEventListener("click", function () {

            const selectedCategory =
                category.dataset.category;

            categoryFilter.value = selectedCategory;

            filterProducts();

            document.getElementById("shop").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // 7. Add Products to Cart
    productContainer.addEventListener("click", function (event) {

        if (event.target.classList.contains("add-cart")) {

            const productId =
                Number(event.target.dataset.id);

            const selectedProduct =
                products.find(function (product) {
                    return product.id === productId;
                });

            const existingItem =
                cart.find(function (item) {
                    return item.id === productId;
                });

            if (existingItem) {

                existingItem.quantity++;

            } else {

                cart.push({
                    ...selectedProduct,
                    quantity: 1
                });

            }

            saveCart();

            alert(selectedProduct.name + " added to your cart!");

        }

    });


    // 8. Save Cart in Local Storage
    function saveCart() {

        localStorage.setItem(
            "coffeeCart",
            JSON.stringify(cart)
        );

        updateCart();

    }


    // 9. Update Cart Count
    function updateCart() {

        let totalItems = 0;

        cart.forEach(function (item) {
            totalItems += item.quantity;
        });

        cartCount.innerText = totalItems;

        displayCart();

    }


    // 10. Display Cart Items
    function displayCart() {

        cartItems.innerHTML = "";

        let totalPrice = 0;

        if (cart.length === 0) {

            cartItems.innerHTML =
                "<p>Your cart is empty. Start shopping!</p>";

        }

        cart.forEach(function (item) {

            totalPrice += item.price * item.quantity;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div>
                    <h4>${item.name}</h4>

                    <p>₹${item.price.toLocaleString("en-IN")}</p>

                    <div class="quantity-controls">

                        <button class="decrease"
                            data-id="${item.id}">−</button>

                        <span>${item.quantity}</span>

                        <button class="increase"
                            data-id="${item.id}">+</button>

                        <button class="remove-button"
                            data-id="${item.id}">Remove</button>

                    </div>
                </div>
            `;

            cartItems.appendChild(cartItem);

        });

        cartTotal.innerText =
            totalPrice.toLocaleString("en-IN");

    }


    // 11. Increase, Decrease and Remove Products
    cartItems.addEventListener("click", function (event) {

        const productId = Number(event.target.dataset.id);

        if (!productId) return;

        const item = cart.find(function (product) {
            return product.id === productId;
        });

        if (!item) return;

        if (event.target.classList.contains("increase")) {

            item.quantity++;

        }

        else if (event.target.classList.contains("decrease")) {

            item.quantity--;

            if (item.quantity <= 0) {

                cart = cart.filter(function (product) {
                    return product.id !== productId;
                });

            }

        }

        else if (event.target.classList.contains("remove-button")) {

            cart = cart.filter(function (product) {
                return product.id !== productId;
            });

        }

        saveCart();

    });


    // 12. Open Cart
    cartButton.addEventListener("click", function () {

        cartOverlay.classList.add("active");

    });


    // 13. Close Cart
    document.getElementById("close-cart")
        .addEventListener("click", function () {

            cartOverlay.classList.remove("active");

        });


    cartOverlay.addEventListener("click", function (event) {

        if (event.target === cartOverlay) {
            cartOverlay.classList.remove("active");
        }

    });


    // 14. Shop Now Button
    document.getElementById("shop-now")
        .addEventListener("click", function () {

            document.getElementById("shop").scrollIntoView({
                behavior: "smooth"
            });

        });


    // 15. Promotional Button
    document.getElementById("promo-button")
        .addEventListener("click", function () {

            document.getElementById("shop").scrollIntoView({
                behavior: "smooth"
            });

        });


    // 16. Newsletter Subscription
    document.getElementById("newsletter-form")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const email =
                document.getElementById("email").value;

            alert("Thank you for subscribing, " + email + "!");

            this.reset();

        });


    // 17. Checkout
    document.getElementById("checkout-button")
        .addEventListener("click", function () {

            if (cart.length === 0) {

                alert("Your cart is empty!");

                return;

            }

            let total = cart.reduce(function (sum, item) {
                return sum + item.price * item.quantity;
            }, 0);

            alert(
                "Thank you for shopping with Brew & Bean!\n" +
                "Your order total is ₹" +
                total.toLocaleString("en-IN") +
                "\n\nPay On Delivery. Thank You!!"
            );

            cart = [];

            saveCart();

            cartOverlay.classList.remove("active");

        });


    // 18. Initial Display
    displayProducts(products);

    updateCart();

});