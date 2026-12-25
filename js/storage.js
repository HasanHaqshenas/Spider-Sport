
// Read cart from localStorage
function getCart() {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Read orders from localStorage
function getOrders() {
    const orders = localStorage.getItem("orders");
    return orders ? JSON.parse(orders) : [];
}

// Save orders to localStorage
function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

// Update cart icon count
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => {
        return total + item.qty;
    }, 0);

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count.toLocaleString("fa-IR");
    }
}

// Update count when page loads
document.addEventListener("DOMContentLoaded", updateCartCount);
