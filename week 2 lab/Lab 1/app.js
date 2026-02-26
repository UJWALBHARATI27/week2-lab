let cartQuantity = 0;

function updateDisplay() {
    document.getElementById("quantity").innerText = cartQuantity;
}

function showQuantity() {
    alert("Cart Quantity: " + cartQuantity);
}

function addToCart() {
    cartQuantity = cartQuantity + 1;
    updateDisplay();
}

function addTwo() {
    cartQuantity = cartQuantity + 2;
    updateDisplay();
}

function addThree() {
    cartQuantity = cartQuantity + 3;
    updateDisplay();
}

function resetCart() {
    cartQuantity = 0;
    updateDisplay();
    alert("Cart has been reset to 0");
}