
const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")


function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    
      

    const dolarToday = 5.2
    const euroToday = 5.6
    const libraToday = 6.2

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

    if (currencySelect.value.includes("Dólar")) {
        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value.includes("Euro")) {
        currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelect.value.includes("Libra")) {
        currencyValue.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

    


}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-image")

    if (currencySelect.value.includes("Dólar")) {
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/Dólar.png"
    }

    if (currencySelect.value.includes("Euro")) {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/Euro.png"
    }

    if (currencySelect.value.includes("Libra")) {
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "./assets/Libra.png"
    }

    

    convertValues()

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)

}