/*
    @Desafios
    Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.

    Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.

    Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.

    Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.

    Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.

    Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
*/

//Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.
function calculaImc(alt, peso){
    return peso / (alt * alt);
}

let imc = calculaImc(70, 1.75);

console.log(imc);


//Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
function calculaFatorial(num){
    if(num === 0 || num === 1){
        return 1;
    }

    let fatorial = 1;
    for (let i = 2; i <= num; i++) {
        fatorial *= i;
    }

    return fatorial;
}

let numeroFatorado = calculaFatorial(5);

console.log(`O fatorial de 5 é ${numeroFatorado}`);


//Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.
function converteValor(valor){
    let dolar = 4.80;

    let valorResultado = valor * dolar;

    return valorResultado;
}

let valorDolar = converteValor(5);

console.log(valorDolar);


//Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.
function calculaPerimetro(a, l){
    return (a + l) * 2;
}

let perimetro = calculaPerimetro(1.70, 2);

console.log(perimetro);

//Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.
function calculaAreaPerimetro(raio){
    let pi = 3.14;
    let area = pi * (raio * raio);
    let perimetro = (pi * 2) * raio;

    return `A área é ${area} e o Perímetro é ${perimetro}`; 
}

areaPerimetro = calculaAreaPerimetro(5);

console.log(areaPerimetro);


//Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
function calculaTabuada(n){
    for(let i = 0; i <= 10; i++){
        resultado = n * i;
        console.log(`${n} x ${i} = ${resultado}`);
    }
}

calculaTabuada(5);
