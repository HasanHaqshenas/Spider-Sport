document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");
    const products = document.querySelectorAll(".product-card");
    const noResults = document.getElementById("no-results");

    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        products.forEach(product => {
            const productName = product.dataset.name.toLowerCase();

            if (productName.includes(searchText)) {
                product.style.display = "";
                visibleCount++;
            } else {
                product.style.display = "none";
            }
        });

        noResults.style.display = visibleCount === 0 ? "block" : "none";
    });
});