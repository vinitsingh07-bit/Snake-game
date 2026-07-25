// -------------------- API --------------------
const BASE_URL = "https://open.er-api.com/v6/latest";

// -------------------- Select Elements --------------------
const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const amount = document.querySelector("#amount");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

// -------------------- Fill Dropdowns --------------------
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let option = document.createElement("option");
        option.value = currCode;
        option.innerText = currCode;

        if (select.id === "from" && currCode === "USD") {
            option.selected = true;
        }

        if (select.id === "to" && currCode === "INR") {
            option.selected = true;
        }

        select.appendChild(option);
    }

    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    });
}

// -------------------- Update Flag --------------------
function updateFlag(element) {
    let currCode = element.value;
    let countryCode = countryList[currCode];

    if (!countryCode) return;

    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// -------------------- Exchange Rate --------------------
async function updateExchangeRate() {

    let amtVal = amount.value;

    if (amtVal === "" || amtVal <= 0) {
        amtVal = 1;
        amount.value = 1;
    }

    const URL = `${BASE_URL}/${fromCurr.value}`;

    try {

        const response = await fetch(URL);

        if (!response.ok) {
            throw new Error("API Error");
        }

        const data = await response.json();

        const rate = data.rates[toCurr.value];

        if (!rate) {
            msg.innerText = "Currency not supported.";
            return;
        }

        const finalAmount = (amtVal * rate).toFixed(2);

        msg.innerText =
            `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

    } catch (error) {
        console.error(error);
        msg.innerText = "Failed to fetch exchange rate.";
    }
}

// -------------------- Button --------------------
btn.addEventListener("click", (e) => {
    e.preventDefault();
    updateExchangeRate();
});

// -------------------- Page Load --------------------
window.addEventListener("load", () => {

    updateFlag(fromCurr);
    updateFlag(toCurr);

    updateExchangeRate();

});