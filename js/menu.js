function calculateTotal(price, qty) {
    if (qty < 0) throw new Error("Quantity cannot be negative");
    return price * qty;
}
let total = calculateTotal(50, 2);
document.getElementById("menu").innerText = "Total: R" + total;
console.log("Total:", total);