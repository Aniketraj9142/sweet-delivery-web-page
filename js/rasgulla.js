document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const nameInput = document.getElementById("name");
    const mobInput = document.getElementById("mob");
    const quantityInput = document.getElementById("order");
    const dateInput = document.getElementById("date");
    const addressInput = document.getElementById("address");

    // Set minimum quantity = 100
    quantityInput.setAttribute("min", "100");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // stop form first, then check

        const name = nameInput.value.trim();
        const mob = mobInput.value.trim();
        const quantity = parseInt(quantityInput.value);
        const date = dateInput.value.trim();
        const address = addressInput.value.trim();

        // Validation checks
        if (!name || !mob || !quantity || !date || !address) {
            alert("⚠️ All fields are compulsory. Please fill them.");
            return;
        }

        if (quantity < 100) {
            alert("⚠️ Minimum order is 100 Lalmohans.");
            return;
        }

        if (mob.length < 10) {
            alert("⚠️ Please enter a valid 10-digit mobile number.");
            return;
        }

        // If everything is okay
        alert(`✅ Order placed successfully!\n\nName: ${name}\nMobile: ${mob}\nQuantity: ${quantity}\nDelivery Date: ${date}\nAddress: ${address}`);
        form.reset(); // clear form after success
    });
});
