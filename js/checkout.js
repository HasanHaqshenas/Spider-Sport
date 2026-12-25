// Handle payment form submission
document.addEventListener("DOMContentLoaded", function () {
    const paymentForm = document.getElementById("payment-form");

    paymentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {
            alert("سبد خرید شما خالی است!");
            return;
        }

        const orders = getOrders();

        const order = {
            id: Date.now(),
            date: new Date().toLocaleDateString("fa-IR"),
            customer: {
                fullname: document.getElementById("fullname").value,
                phone: document.getElementById("phone").value,
                address: document.getElementById("address").value,
                postalCode: document.getElementById("postal-code").value
            },
            shipping: paymentForm.querySelector('input[name="shipping"]:checked').value,
            payment: paymentForm.querySelector('input[name="payment"]:checked').value,
            items: cart,
            total: cart.reduce((sum, item) => {
                return sum + item.price * item.qty;
            }, 0)
        };

        orders.push(order);
        saveOrders(orders);

        saveCart([]);

        window.location.href = "success.html";
    });
});