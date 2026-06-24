
const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencyConvert = document.querySelector(".currency-convert")
const inputCurrency = document.querySelector(".input-currency")




const convertValues = async () => {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")



    const data = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL").then((response) => response.json())


    const currencies = {
        real: 1,
        dolar: Number(data.USDBRL.bid),
        euro: Number(data.EURBRL.bid),
        libra: Number(data.GBPBRL.bid),
        bitcoin: Number(data.BTCBRL.bid)
    }

    const fromCurrency = currencyConvert.value
    const toCurrency = currencySelect.value


    const valueInBRL =
        Number(inputCurrencyValue) * currencies[fromCurrency]

    const convertedValue =
        valueInBRL / currencies[toCurrency]


    if (fromCurrency === "real") {
        currencyValueToConvert.innerHTML =
            new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputCurrencyValue)
    }

    if (fromCurrency === "dolar") {
        currencyValueToConvert.innerHTML =
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputCurrencyValue)
    }

    if (fromCurrency === "euro") {
        currencyValueToConvert.innerHTML =
            new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(inputCurrencyValue)
    }

    if (fromCurrency === "libra") {
        currencyValueToConvert.innerHTML =
            new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP"
            }).format(inputCurrencyValue)
    }

    if (fromCurrency === "bitcoin") {
        currencyValueToConvert.innerHTML =
            Number(inputCurrencyValue).toFixed(8) + " BTC"
    }


    if (toCurrency === "dolar") {
        currencyValueConverted.innerHTML =
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(convertedValue)
    }

    if (toCurrency === "euro") {
        currencyValueConverted.innerHTML =
            new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(convertedValue)
    }

    if (toCurrency === "libra") {
        currencyValueConverted.innerHTML =
            new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP"
            }).format(convertedValue)
    }

    if (toCurrency === "real") {
        currencyValueConverted.innerHTML =
            new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue)
    }

    if (toCurrency === "bitcoin") {
        currencyValueConverted.innerHTML =
            convertedValue.toFixed(8) + " BTC"
    }


}


function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.getElementById("currency-img")
    const currencyNameConvert = document.getElementById("currency-name-convert")
    const currencyImageConvert = document.getElementById("currency-img-convert")



    // 🔵 ORIGEM (DE)
    if (currencyConvert.value === "dolar") {
        currencyNameConvert.innerHTML = "Dólar americano"
        currencyImageConvert.src = "./assets/dolar.png"
    }

    if (currencyConvert.value === "euro") {
        currencyNameConvert.innerHTML = "Euro"
        currencyImageConvert.src = "./assets/euro.png"
    }

    if (currencyConvert.value === "libra") {
        currencyNameConvert.innerHTML = "Libra esterlina"
        currencyImageConvert.src = "./assets/libra.png"
    }

    if (currencyConvert.value === "bitcoin") {
        currencyNameConvert.innerHTML = "Bitcoin"
        currencyImageConvert.src = "./assets/bitcoin.png"
    }

    if (currencyConvert.value === "real") {
        currencyNameConvert.innerHTML = "Real"
        currencyImageConvert.src = "./assets/real.png"
    }

    // 🔴 DESTINO (PARA)
    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    if (currencySelect.value === "libra") {
        currencyName.innerHTML = "Libra esterlina"
        currencyImage.src = "./assets/libra.png"
    }

    if (currencySelect.value === "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin.png"
    }

    if (currencySelect.value === "real") {
        currencyName.innerHTML = "Real"
        currencyImage.src = "./assets/real.png"
    }


}

function updateAllUI() {
    changeCurrency()
}


currencySelect.addEventListener("change", () => {
    changeCurrency()
    convertValues()
})

currencyConvert.addEventListener("change", () => {
    changeCurrency()
    convertValues()
})

inputCurrency.addEventListener("input", convertValues)

convertButton.addEventListener("click", () => {
    convertValues()
    changeCurrency()
})
