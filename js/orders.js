document.addEventListener("DOMContentLoaded", function () {
    const orders = getOrders();
    const ordersList = document.getElementById("orders-list");
    const ordersEmpty = document.getElementById("orders-empty");
    const ordersTable = document.getElementById("orders-table");

    if (orders.length === 0) {
        ordersEmpty.style.display = "block";
        ordersTable.style.display = "none";
        return;
    }

    ordersEmpty.style.display = "none";
    ordersTable.style.display = "table";

    orders.slice().reverse().forEach(order => {
        const row = document.createElement("tr");

        const products = order.items.map(item => {
            return `${item.name} (تعداد: ${item.qty})`;
        }).join("، ");

        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.date}</td>
            <td>${products}</td>
            <td>${order.total.toLocaleString("fa-IR")} تومان</td>
        `;

        ordersList.appendChild(row);
    });
});