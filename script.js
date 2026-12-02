// Localiza o visor da calculadora pelo ID
// const: cria uma variável cujo valor não poderá ser reatribuído
// document: representa o documento HTML que o navegador carregou
// getElementById(): procura um elemento pelo seu id
const visor = document.getElementById("visor");

// Localiza todos os botões da calculadora
// querySelectorAll(): procura todos os elementos que correspondem a um seletor CSS
const botoes = document.querySelectorAll(".botoes button");

// let: usado quando o valor poderá mudar durante o programa
let numeroAtual = "";

// guarda o primeiro número da operação
let primeiroNumero = null;

// guarda a operação matemática escolhida
let operacao = null;

// permite visualizar informações no console do navegador
console.log(visor);
console.log(botoes);

// addEventListener: adiciona um ouvinte de eventos
// click: informa qual evento queremos detectar
// function(): define o que acontecerá quando o evento ocorrer
// console.log(): mostra uma mensagem no console

// Percorre todos os botões da calculadora 
botoes.forEach(function(botao) {

// Detecta quando um botão é clicado 
botao.addEventListener("click", function() {

    // botao.dataset: acessa os atributos personalizados data- do botão
    // .acao: acessa especificamente o atributo data-acao
    // ===: compara dois valores
    // numeroAtual = "": limpa nossa variável

    if (botao.dataset.acao === "limpar") {
    numeroAtual = "";
    primeiroNumero = null;
    operacao = null;
    visor.textContent = "0";

    // verifica se o botão clicado é um operador matemático
} else if (botao.dataset.operacao) {

    // guarda o número digitado até agora
    primeiroNumero = Number(numeroAtual);

    // guarda a operação escolhida
    operacao = botao.dataset.operacao;

    // prepara o visor para receber o próximo número
    numeroAtual = "";

    // verifica se o botão clicado é o igual

} else if (botao.dataset.acao === "inverter") {

    // transforma o texto atual em número
    numeroAtual = Number(numeroAtual);

    // inverte o sinal do número
    numeroAtual = -numeroAtual;

    // transforma novamente em texto
    numeroAtual = String(numeroAtual);

    // atualiza o visor
    visor.textContent = numeroAtual.replace(".", ",");  
    
} else if (botao.dataset.acao === "porcentagem") {

    // transforma o número atual em porcentagem
    numeroAtual = Number(numeroAtual) / 100;

    // transforma novamente em texto
    numeroAtual = String(numeroAtual);

    // atualiza o visor
    visor.textContent = numeroAtual.replace(".", ",");    

} else if (botao.dataset.acao === "igual") {

    // guarda o segundo número digitado
    let segundoNumero = Number(numeroAtual);

    // guarda o resultado do cálculo
    let resultado;

    // verifica se existe uma operação e um segundo número
    if (operacao === null || numeroAtual === "") {
    return;
    }

    // Verifica qual operação foi escolhida
    switch (operacao) {

    case "somar":
    resultado = primeiroNumero + segundoNumero;
    break;

    case "subtrair":
    resultado = primeiroNumero - segundoNumero;
    break;

    case "multiplicar":
    resultado = primeiroNumero * segundoNumero;
    break;

    case "dividir":
    if (segundoNumero === 0) {
    visor.textContent = "Erro";
    numeroAtual = "";
    primeiroNumero = null;
    operacao = null;
    return;
    }

    resultado = primeiroNumero / segundoNumero;
    break;

}

    // arredonda o resultado para evitar imprecisões decimais
    resultado = Number(resultado.toFixed(10));
    visor.textContent = String(resultado).replace(".", ",");
    
    // guarda o resultado para permitir continuar calculando
    numeroAtual = String(resultado);

    // mostra as informações no console
    console.log("Primeiro número:", primeiroNumero);
    console.log("Operação:", operacao);
    console.log("Segundo número:", segundoNumero);

} else {

    // verifica se o botão clicado é a vírgula
    if (botao.textContent === ",") {

    // verifica se o número já possui um ponto decimal
    if (!numeroAtual.includes(".")) {    

    // acrescenta o ponto apenas se ainda não existir
    numeroAtual += ".";  
    }  

} else {

    // acrescenta o número clicado
    numeroAtual += botao.textContent;

}

    // mostra o número no visor, substituindo o ponto por vírgula
    visor.textContent = numeroAtual.replace(".", ",");
}

});
});