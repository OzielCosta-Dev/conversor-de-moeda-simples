// Seleciona o botão de conversão
const convertButton = document.querySelector(".convert-button")

// Seleciona o seletor de moeda de destino
const currencySelect = document.querySelector(".currency-select")

// Seleciona o seletor de moeda de origem
const coinSelect = document.querySelector(".currency-select-one")




// Função que realiza a conversão dos valores
function convertValues() {
    // Obtém o valor inserido no input de moeda
    const inputCurrencyValue = document.querySelector(".input-currency").value
    // Seleciona o elemento que mostra o valor em Real
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // Valor em real
    // Seleciona o elemento que mostra o valor convertido
    const currencyValueConverted = document.querySelector(".currency-value") // Outras moedas
    // Exibe no console o valor selecionado no seletor de moeda

    const fromCurrency = coinSelect.value // moeda de origem
    const toCurrency = currencySelect.value // moeda destino

    /*console.log(currencySelect.value)*/

    // Taxa de câmbio para Dólar
    const dolarToday = 4.9
    // Taxa de câmbio para Euro
    const euroToday = 6.2
    // Taxa de câmbio para Libra
    const libraToday = 6.7
    // Taxa de câmbio para Bitcoin
    const bitcoinToday = 401.9
    // Taxa de câmbio para Real
    const realToday = 1


    // Dolar para Real
     if (currencySelect.value == "real2" && coinSelect.value == "dolar1") {
        // Formata e exibe o valor convertido em Real
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"

        }).format(inputCurrencyValue * dolarToday)
    } 
    // Real para Dólar
    if (currencySelect.value == "eua" && coinSelect.value == "brasil") {
        // Formata e exibe o valor convertido em Dólar
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"

        }).format(inputCurrencyValue / dolarToday)
    } 

    // Real para Euro
    if (currencySelect.value == "euro" && coinSelect.value == "brasil") {
        // Formata e exibe o valor convertido em Euro
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"

        }).format(inputCurrencyValue / euroToday)
    }
    
    //Euro para Real
     if (currencySelect.value == "real2" && coinSelect.value == "euro1") {
        // Formata e exibe o valor convertido em Euro
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"

        }).format(inputCurrencyValue * euroToday)
    }


    //Real para Libra
    if (currencySelect.value == "libra" && coinSelect.value == "brasil") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat("EN-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

     //Libra para Real
    if (currencySelect.value == "real2" && coinSelect.value == "libra1") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue * libraToday)
    }

    // Real para bitcoin
    if (currencySelect.value == "bitcoin" && coinSelect.value == "brasil") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue / bitcoinToday)
    }

    // Bitcoin para Real
    if (currencySelect.value == "real2" && coinSelect.value == "bitcoin1") {

        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue * bitcoinToday)
    }


      
    // Formata e exibe o valor de origem

    if (coinSelect.value == "brasil") {

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

}

if (coinSelect.value == "dolar1") {

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputCurrencyValue)

}

if (coinSelect.value == "euro1") {

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR"
    }).format(inputCurrencyValue)

}

if (coinSelect.value == "libra1") {

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("EN-GB", {
        style: "currency",
        currency: "GBP"
    }).format(inputCurrencyValue)


}

if (coinSelect.value == "bitcoin1") {

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "BTC"
    }).format(inputCurrencyValue)

}
  
}



function changeCurrency1() {
    const currencyName1 = document.getElementById("currency-name1")
    const currencyImage1 = document.querySelector(".currency-img1")


    // coloca a imgem do real
     if (coinSelect.value == "brasil") {
        currencyName1.innerHTML = "Real Brasileiro"
        currencyImage1.src = "./assets/brasil.png"
    }

    // coloca a imgem do dolar
    if (coinSelect.value == "dolar1") {
        currencyName1.innerHTML = "Dolar americano"
        currencyImage1.src = "./assets/usa.png"
    }
    
    // coloca a imgem do euro
    if (coinSelect.value == "euro1") {
        currencyName1.innerHTML = "Euro"
        currencyImage1.src = "./assets/euro.png"
    }
    
    // muda a imagem para libra
      if (coinSelect.value == "libra1") {
        currencyName1.innerHTML = "libra"
        currencyImage1.src = "./assets/libra.png"
    }
    // muda a imagem para bitcoin
      if (coinSelect.value == "bitcoin1") {
        currencyName1.innerHTML = "Bitcoin"
        currencyImage1.src = "./assets/bit.png"
      }

     convertValues()
}










function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")


    // coloca a imgem do dolar
    if (currencySelect.value == "eua") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/usa.png"
    }
    // muda a imagem para Euro
    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }
    // muda a imagem para Libra
      if (currencySelect.value == "libra") {
        currencyName.innerHTML = "libra"
        currencyImage.src = "./assets/libra.png"
    }
    // muda a imagem para Bitcoin
      if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bit.png"
      }
     
        // muda a imagem para Real
      if (currencySelect.value == "real2") {
        currencyName.innerHTML = "Real"
        currencyImage.src = "./assets/brasil.png"
      }


    convertValues() // Chama a função de conversão quando a moeda muda

    
}

coinSelect.addEventListener("change", changeCurrency1)

// Adiciona ouvinte de evento para mudança no seletor de moeda
currencySelect.addEventListener("change", changeCurrency) 
// Adiciona um ouvinte de evento para o clique no botão de conversão
convertButton.addEventListener("click", convertValues)

/*
Descrição do código:
Este código implementa um conversor de moedas simples em JavaScript.
Ele permite ao usuário inserir um valor em Reais (BRL) e convertê-lo para Dólar (USD) ou Euro (EUR),
baseado na seleção no seletor de moeda. As taxas de câmbio são fixas (Dólar: 5.2, Euro: 6.2).
Ao clicar no botão "Converter", o valor é processado, formatado e exibido nos elementos HTML correspondentes.
Utiliza a API Intl.NumberFormat para formatação de moedas de acordo com as localidades.
*/