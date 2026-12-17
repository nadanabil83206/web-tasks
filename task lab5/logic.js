let bill = document.getElementById("billAmount");

let button = document.getElementById("calculateBtn");

let tipResult = document.getElementById("tipResult");

let totalResult = document.getElementById("totalResult");

let errorMessage = document.getElementById("errorMessage");


button.addEventListener("click", function() {

    let billValue = Number(bill.value);

    if (bill.value.trim() === "" || !Number.isFinite(billValue)) {

    errorMessage.textContent = "Please enter a valid amount";

    return;
} 
    errorMessage.textContent = "";
    let tip = billValue * 0.15;
    let total = billValue + tip;
    tipResult.textContent = "Tip: $" + tip.toFixed(2);
    totalResult.textContent = "Total: $" + total.toFixed(2);

});