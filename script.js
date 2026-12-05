
// CARVER STREETWEAR — JAVASCRIPT

// 1. Shop information
const shopName = "Carver Streetwear";
const currentYear = new Date().getFullYear();

// 2. Running total
let runningTotal = 0;

// 3. Display the shop name
const shopNameElement = document.getElementById("shop-name");

if (shopNameElement) {
    shopNameElement.textContent = shopName;
}

// 4. Dynamic copyright
const copyrightElement = document.getElementById("copyright");

if (copyrightElement) {
    copyrightElement.textContent =
        `© ${currentYear} ${shopName}. All rights reserved.`;
}

// 5. Calculate the total of all listed products
const priceElements = document.querySelectorAll(".product-card .price");

priceElements.forEach(priceElement => {
    const price = Number(
        priceElement.textContent.replace(/[^\d.]/g, "")
    );

    if (Number.isFinite(price)) {
        runningTotal += price;
    }
});

// Display the computed total
const subtotalElement = document.getElementById("collection-subtotal");

if (subtotalElement) {
    const formattedTotal = new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        maximumFractionDigits: 0
    }).format(runningTotal);

    subtotalElement.textContent =
        `Total collection value: ${formattedTotal}`;
}

// 6. Labelled console messages
console.log("Shop name:", shopName);
console.log("Current year:", currentYear);
console.log("Collection total:", runningTotal);