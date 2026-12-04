
const monthly = document.getElementById("monthly");
const yearly = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");

function setPeriod(period) {

    prices.forEach(function(price) {

        const amount = price.dataset[period];

        const unit = period === "monthly"
            ? " / month"
            : " / year";

        price.innerHTML = "₹" + amount +
            "<span>" + unit + "</span>";

    });

    monthly.classList.toggle(
        "active", period === "monthly"
    );

    yearly.classList.toggle(
        "active", period === "yearly"
    );

    monthly.setAttribute(
        "aria-pressed", period === "monthly"
    );

    yearly.setAttribute(
        "aria-pressed", period === "yearly"
    );
}

monthly.addEventListener("click", function() {
    setPeriod("monthly");
});

yearly.addEventListener("click", function() {
    setPeriod("yearly");
});

setPeriod("monthly");
