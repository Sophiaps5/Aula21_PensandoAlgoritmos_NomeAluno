function calcularMedia(numeros) {
    let soma = 0;

    for (let numero of numeros) {
        soma += numero;
    }

    return soma / numeros.length;
}

function verificaParOuImpar(numero) {
    return numero % 2 === 0 ? "Par" : "Ímpar";
}

function maioresQueCinco(numeros) {
    return numeros.filter(n => n > 5);
}

// Teste da função de média
console.log("Média:", calcularMedia([5, 7, 9, 6]));

// Teste da função par ou ímpar
console.log("Número 8:", verificaParOuImpar(8));
console.log("Número 7:", verificaParOuImpar(7));

// Teste da função filter
console.log("Maiores que 5:", maioresQueCinco([2, 4, 6, 8, 3, 10, 1]));