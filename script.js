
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


// ========================================
// 7. STOCK STATUS
// ========================================

const stockCount = 8;
const stockStatusElement = document.getElementById("stock-status");

if (stockStatusElement) {
    if (stockCount > 10) {
        stockStatusElement.textContent = "In stock";
    } else if (stockCount >= 1 && stockCount <= 10) {
        stockStatusElement.textContent = "Only a few left";
    } else if (stockCount === 0) {
        stockStatusElement.textContent = "Sold out";
    } else {
        stockStatusElement.textContent = "Stock information unavailable";
    }
}

// ========================================
// 8. FREE DELIVERY CHECK
// ========================================

const orderTotal = 2500;
const isMember = true;

const qualifiesForFreeDelivery =
    orderTotal >= 2000 && isMember === true;

const deliveryFee = qualifiesForFreeDelivery ? 0 : 150;
const finalTotal = orderTotal + deliveryFee;

const deliveryResultElement = document.getElementById("delivery-result");
const finalTotalElement = document.getElementById("final-total");

if (deliveryResultElement) {
    deliveryResultElement.textContent =
        deliveryFee === 0
            ? "Free delivery"
            : `Delivery fee: ₱${deliveryFee}`;
}

if (finalTotalElement) {
    finalTotalElement.textContent =
        `Final total: ₱${finalTotal.toLocaleString("en-PH")}`;
}

// ========================================
// 9. SHOP OPEN OR CLOSED
// ========================================

const shopIsOpen = true;
const shopStatusElement = document.getElementById("shop-status");

if (shopStatusElement) {
    shopStatusElement.textContent =
        shopIsOpen ? "Open today" : "Closed today";
}

// Decision outputs
console.log("Stock status:", stockStatusElement?.textContent);
console.log("Delivery fee:", deliveryFee);
console.log("Final order total:", finalTotal);
console.log("Shop status:", shopStatusElement?.textContent);
