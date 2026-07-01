document.addEventListener("DOMContentLoaded", () => {
    const searchBar = document.querySelector(".logo input[type='search']");
    const products = document.querySelectorAll(".product");

    // Search filter
    searchBar.addEventListener("input", () => {
        const filter = searchBar.value.toLowerCase();
        products.forEach(product => {
            const text = product.innerText.toLowerCase();
            if (text.includes(filter)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });

    // Click product -> alert
    products.forEach(product => {
        product.addEventListener("click", () => {
            const sweet = product.querySelector("h3").innerText;
            alert(`You selected: ${sweet}`);
        });
    });
});
