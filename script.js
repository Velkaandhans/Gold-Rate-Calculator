
const GST_RATE = 0.03;

const priceModeBtn = document.getElementById("priceModeBtn");
const wastageModeBtn = document.getElementById("wastageModeBtn");

const priceCalculator = document.getElementById("priceCalculator");
const wastageCalculator = document.getElementById("wastageCalculator");


// =====================================
// MODE TOGGLE
// =====================================

priceModeBtn.addEventListener("click", function () {
    priceCalculator.style.display = "block";
    wastageCalculator.style.display = "none";

    priceModeBtn.classList.add("active");
    wastageModeBtn.classList.remove("active");
});

wastageModeBtn.addEventListener("click", function () {
    priceCalculator.style.display = "none";
    wastageCalculator.style.display = "block";

    wastageModeBtn.classList.add("active");
    priceModeBtn.classList.remove("active");
});


// =====================================
// CURRENCY FORMATTER
// =====================================

function formatRupees(value) {
    return "₹" + value.toLocaleString("en-IN", {
        minimumFractionDigits: 4,
        maximumFractionDigits: 4
    });
}


// =====================================
// CALCULATOR 1: JEWELLERY PRICE
// =====================================

document.getElementById("calculateBtn")
    .addEventListener("click", calculatePrice);

function calculatePrice() {

    const goldRate = parseFloat(
        document.getElementById("goldRate").value
    );

    const goldWeight = parseFloat(
        document.getElementById("goldWeight").value
    );

    const wastagePercentage = parseFloat(
        document.getElementById("wastage").value
    );

    const errorMessage = document.getElementById("priceError");
    const results = document.getElementById("priceResults");

    // Validation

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

    // Actual Gold Price

    const actualPrice = goldRate * goldWeight;

    // Price After Wastage

    const priceAfterWastage =
        actualPrice * (1 + wastagePercentage / 100);

    // Wastage Value

    const wastageValue = priceAfterWastage - actualPrice;

    // GST Calculation

    const gstValue = priceAfterWastage * GST_RATE;

    // Final Price

    const finalPrice = priceAfterWastage + gstValue;

    // Display Results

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

    results.style.display = "block";
}


// =====================================
// CALCULATOR 2: FIND WASTAGE PERCENTAGE
// =====================================

document.getElementById("findWastageBtn")
    .addEventListener("click", calculateReverseWastage);

function calculateReverseWastage() {

    const goldRate = parseFloat(
        document.getElementById("reverseGoldRate").value
    );

    const goldWeight = parseFloat(
        document.getElementById("reverseGoldWeight").value
    );

    const finalAmount = parseFloat(
        document.getElementById("finalAmount").value
    );

    const errorMessage = document.getElementById("wastageError");
    const results = document.getElementById("wastageResults");

    // Get GST selection

    const gstOption = document.querySelector(
        'input[name="gstOption"]:checked'
    ).value;

    // Validation

    if (
        !Number.isFinite(goldRate) ||
        !Number.isFinite(goldWeight) ||
        !Number.isFinite(finalAmount) ||
        goldRate <= 0 ||
        goldWeight <= 0 ||
        finalAmount <= 0
    ) {

        errorMessage.textContent =
            "Please enter valid values. All amounts and weight must be greater than zero.";

        results.style.display = "none";
        return;
    }

    errorMessage.textContent = "";

    // Actual Gold Price

    const actualPrice = goldRate * goldWeight;

    // Calculate price before GST

    let priceBeforeGST;
    let gstAdjustment;

    if (gstOption === "included") {

        // Remove GST from the quoted amount

        priceBeforeGST = finalAmount / (1 + GST_RATE);

        gstAdjustment = finalAmount - priceBeforeGST;

    } else {

        // GST is not included

        priceBeforeGST = finalAmount;

        gstAdjustment = 0;
    }

    // Calculate wastage value

    const wastageValue = priceBeforeGST - actualPrice;

    // Calculate wastage percentage

    const wastagePercentage =
        (wastageValue / actualPrice) * 100;

    // Display Results

    document.getElementById("reverseActualPrice").textContent =
        formatRupees(actualPrice);

    document.getElementById("quotedAmount").textContent =
        formatRupees(finalAmount);

    document.getElementById("gstAdjustment").textContent =
        formatRupees(gstAdjustment);

    document.getElementById("priceBeforeGST").textContent =
        formatRupees(priceBeforeGST);

    document.getElementById("reverseWastageValue").textContent =
        formatRupees(wastageValue);

    document.getElementById("calculatedWastage").textContent =
        wastagePercentage.toFixed(4) + "%";

    // Display results

    results.style.display = "block";
}


// =====================================
// ENTER KEY SUPPORT
// =====================================

document.querySelectorAll("input").forEach(input => {

    input.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            if (priceCalculator.style.display !== "none") {
                calculatePrice();
            } else {
                calculateReverseWastage();
            }

        }

    });

});
