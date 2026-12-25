document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("product-search");
    const products = document.querySelectorAll(".product-card");

    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.trim().toLowerCase();

        products.forEach(product => {
            const productName = product.dataset.name.toLowerCase();

            if (productName.includes(searchText)) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });
    });
});