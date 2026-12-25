// Add product to cart
function addToCart(product) {
    const cart = getCart();

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    saveCart(cart);

    alert("محصول به سبد خرید اضافه شد!");
}

// Handle add to cart buttons
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".product-card .add-to-cart");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            const card = button.closest(".product-card");

            const product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: Number(card.dataset.price),
                image: card.querySelector("img").getAttribute("src")
            };

            addToCart(product);
        });
    });
});

// Handle product details links
document.addEventListener("DOMContentLoaded", function () {
    const productLinks = document.querySelectorAll(".product-link");

    productLinks.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            const card = link.closest(".product-card");

            const product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: Number(card.dataset.price),
                image: card.querySelector("img").getAttribute("src")
            };

            localStorage.setItem("selectedProduct", JSON.stringify(product));

            window.location.href = "product.html";
        });
    });
});

// Display selected product details
document.addEventListener("DOMContentLoaded", function () {
    const selectedProduct = localStorage.getItem("selectedProduct");

    if (!selectedProduct) {
        return;
    }

    const product = JSON.parse(selectedProduct);

    document.getElementById("detail-image").src = product.image;
    document.getElementById("detail-name").textContent = product.name;
    document.getElementById("detail-price").textContent =
        product.price.toLocaleString("fa-IR") + " تومان";
});

// Add selected product to cart from details page
document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("detail-add-to-cart");

    if (!button) {
        return;
    }

    button.addEventListener("click", function () {
        const selectedProduct = localStorage.getItem("selectedProduct");

        if (!selectedProduct) {
            alert("لطفاً ابتدا یک محصول انتخاب کنید!");
            return;
        }

        const product = JSON.parse(selectedProduct);

        addToCart(product);
    });
});