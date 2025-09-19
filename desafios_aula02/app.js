/*
    @Desafios
    Criar uma função que exibe "Olá, mundo!" no console.

    Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.

    Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.

    Criar uma função que recebe três números como parâmetros e retorna a média deles.

    Criar uma função que recebe dois números como parâmetros e retorna o maior deles.

    Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
*/

//Criar uma função que exibe "Olá, mundo!" no console.
function olaMundo(){
    console.log("Olá, mundo!");
}

olaMundo();

//Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
function exibeNome(nome){
    console.log(`Olá ${nome}`);
}

exibeNome('Guilherme Marinho');


//Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function calculaDobro(numero){
    return numero * 2;
}

let resultadoDobro = calculaDobro(6);

console.log(`O dobro do número é ${resultadoDobro}`);


//Criar uma função que recebe três números como parâmetros e retorna a média deles.
function calculaMedia(n1, n2, n3){
    return (n1 + n2 + n3) / 3;
}

let resultadoMedia = calculaMedia(6, 7, 8);

console.log(`A média dos números é: ${resultadoMedia}`);


//Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function encontrarMaior(a, b){
    return a > b ? a : b
}

let maiorNumero = encontrarMaior(6, 7);

console.log(maiorNumero);


//Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function multiplicacaoNumero(num){
    return num * num;
}

let resultadoMult = multiplicacaoNumero(6);

console.log(resultadoMult);