// Display cart products
function displayCart() {
    const cart = getCart();

    const cartItems = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");
    const cartSummary = document.getElementById("cart-summary");

    cartItems.querySelectorAll(".cart-item").forEach(item => {
        item.remove();
    });

    if (cart.length === 0) {
        cartEmpty.style.display = "block";
        cartSummary.style.display = "none";
        return;
    }

    cart.forEach(product => {
    const item = document.createElement("div");
    item.className = "cart-item";

    item.innerHTML = `
        <div class="cart-item-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p>قیمت واحد: ${product.price.toLocaleString("fa-IR")} تومان</p>

            <div class="cart-quantity">
                <button type="button" class="decrease-btn">-</button>
                <span>${product.qty}</span>
                <button type="button" class="increase-btn">+</button>
            </div>

            <p>جمع: ${(product.price * product.qty).toLocaleString("fa-IR")} تومان</p>
        </div>

        <button type="button" class="remove-btn">حذف محصول</button>
    `;

    cartItems.appendChild(item);
    item.querySelector(".increase-btn").addEventListener("click", function () {
    const updatedCart = getCart();
    const selectedProduct = updatedCart.find(p => p.id === product.id);

    selectedProduct.qty++;

    saveCart(updatedCart);
    displayCart();
});
    item.querySelector(".decrease-btn").addEventListener("click", function () {
        const updatedCart = getCart();
        const selectedProduct = updatedCart.find(p => p.id === product.id);

        if (selectedProduct.qty > 1) {
            selectedProduct.qty--;
            saveCart(updatedCart);
            displayCart();
        }
    });
    item.querySelector(".remove-btn").addEventListener("click", function () {
    const updatedCart = getCart();

    const filteredCart = updatedCart.filter(p => p.id !== product.id);

    saveCart(filteredCart);
    displayCart();
});
});
const total = cart.reduce((sum, product) => {
    return sum + product.price * product.qty;
}, 0);

document.getElementById("cart-total").textContent =
    total.toLocaleString("fa-IR") + " تومان";

    cartEmpty.style.display = "none";
    cartSummary.style.display = "block";
}
// Display cart when page loads
document.addEventListener("DOMContentLoaded", function () {
    displayCart();
});
