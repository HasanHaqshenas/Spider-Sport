document.addEventListener("DOMContentLoaded", function () {
    const orders = getOrders();
    const ordersList = document.getElementById("orders-list");
    const ordersEmpty = document.getElementById("orders-empty");

    if (orders.length === 0) {
        ordersEmpty.style.display = "block";
        return;
    }

    ordersEmpty.style.display = "none";

    orders.forEach(order => {
        const orderElement = document.createElement("div");
        orderElement.className = "order-status";

        let productsHTML = "";

        order.items.forEach(item => {
            productsHTML += `
                <p>${item.name} - تعداد: ${item.qty}</p>
            `;
        });

        orderElement.innerHTML = `
            <h2>سفارش شماره ${order.id}</h2>
            <p>تاریخ ثبت: ${order.date}</p>
            <p>نام خریدار: ${order.customer.fullname}</p>
            <div>${productsHTML}</div>
            <p>مبلغ کل: ${order.total.toLocaleString("fa-IR")} تومان</p>
        `;

        ordersList.appendChild(orderElement);
    });
});