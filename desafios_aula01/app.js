/*
    @Desafios
    PRINCIPAL: Faça o download de outro projeto clicando neste link e abra no Visual Studio Code.

    Altere o conteúdo da tag h1 com document.querySelector e atribua o seguinte texto: Hora do Desafio.

    Crie uma função que exiba no console a mensagem O botão foi clicado sempre que o botão Console for pressionado.

    Crie uma função que exiba um alerta com a mensagem: Eu amo JS, sempre que o botão Alerta for pressionado.

    Crie uma função que é executada quando o botão prompt é clicado, perguntando o nome de uma cidade do Brasil. Em seguida, exiba um alerta com a mensagem concatenando a resposta com o texto: Estive em {cidade} e lembrei de você.

    Ao clicar no botão soma, peça 2 números inteiros e exiba o resultado da soma em um alerta.
*/

//Altere o conteúdo da tag h1 com document.querySelector e atribua o seguinte texto: Hora do Desafio.
let conteudoH1 = document.querySelector('h1');
conteudoH1.innerHTML = 'Hora do Desafio';


//Crie uma função que exiba no console a mensagem O botão foi clicado sempre que o botão Console for pressionado.
function botaoClicado(){
    console.log('O botão foi clicado');
}


//Crie uma função que exiba um alerta com a mensagem: Eu amo JS, sempre que o botão Alerta for pressionado.
function exibeMensagem(){
    alert('Eu amo JS');
}


//Crie uma função que é executada quando o botão prompt é clicado, perguntando o nome de uma cidade do Brasil. Em seguida, exiba um alerta com a mensagem concatenando a resposta com o texto: Estive em {cidade} e lembrei de você.
function perguntaCidade(){
    let cidade = prompt("Diga o nome de uma cidade do Brasil");

    alert(`Estive em ${cidade} e lembrei de você.`);
}


//Ao clicar no botão soma, peça 2 números inteiros e exiba o resultado da soma em um alerta.
function somaNumeros(){
    let numero1 = parseInt(prompt('Digite um número para soma'));
    let numero2 = parseInt(prompt('Digite outro número para soma'));

    let resultado = numero1 + numero2;

    alert(`A soma do número ${numero1} com o número ${numero2} é igual a ${resultado}`);

}