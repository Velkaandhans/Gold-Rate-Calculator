
const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", calculatePrice);

function calculatePrice() {

    // Get input values
    const goldRate = parseFloat(
        document.getElementById("goldRate").value
    );

    const goldWeight = parseFloat(
        document.getElementById("goldWeight").value
    );

    const wastagePercentage = parseFloat(
        document.getElementById("wastage").value
    );

    const errorMessage = document.getElementById("errorMessage");
    const results = document.getElementById("results");

    // Validate inputs
    if (
        !Number.isFinite(goldRate) ||
        !Number.isFinite(goldWeight) ||
        !Number.isFinite(wastagePercentage) ||
        goldRate <= 0 ||
        goldWeight <= 0 ||
        wastagePercentage < 0
    ) {
        errorMessage.textContent =
            "Please enter valid values. Gold rate and weight must be greater than zero, and wastage cannot be negative.";

        results.style.display = "none";
        return;
    }

    errorMessage.textContent = "";

    // Calculation 1: Actual gold price
    const actualPrice = goldRate * goldWeight;

    // Calculation 2: Gold price after wastage
    const priceAfterWastage =
        actualPrice * (1 + wastagePercentage / 100);

    // Calculation 3: Wastage value
    const wastageValue = priceAfterWastage - actualPrice;

    // Calculation 4: GST (3%)
    const finalPrice = priceAfterWastage * 1.03;

    // Calculation 5: GST value
    const gstValue = finalPrice - priceAfterWastage;

    // Format currency to 4 decimal places
    function formatRupees(value) {
        return "₹" + value.toLocaleString("en-IN", {
            minimumFractionDigits: 4,
            maximumFractionDigits: 4
        });
    }

    // Display results
    document.getElementById("actualPrice").textContent =
        formatRupees(actualPrice);

    document.getElementById("priceAfterWastage").textContent =
        formatRupees(priceAfterWastage);

    document.getElementById("wastageValue").textContent =
        formatRupees(wastageValue);

    document.getElementById("gstValue").textContent =
        formatRupees(gstValue);

    document.getElementById("finalPrice").textContent =
        formatRupees(finalPrice);
    // Calculate when Enter key is pressed in any input field
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            calculatePrice();
        }
    });
});

    results.style.display = "block";
}
