

// ======================================================
// GUIA DE VARIÁVEIS EM JAVASCRIPT
// ======================================================

// -------------------------------
// DECLARAÇÃO DE VARIÁVEIS
// -------------------------------
let nome = "Ane";       // let = variável que pode mudar
const idade = 25;       // const = constante (não muda)
var cidade = "Recife";  // var = jeito antigo, evite usar

// -------------------------------
// STRINGS (TEXTOS)
// -------------------------------
let linguagem = "JavaScript";          // aspas duplas
let frase = 'Aprendendo JS!';          // aspas simples
let template = `Olá, ${nome}, você tem ${idade} anos.`; 
// template string (permite colocar variáveis dentro)

// -------------------------------
// NÚMEROS
// -------------------------------
let numeroInteiro = 42;   // inteiro
let numeroDecimal = 3.14; // decimal
let negativo = -10;       // número negativo

// -------------------------------
// BOOLEAN (VERDADEIRO / FALSO)
// -------------------------------
let ligado = true;
let desligado = false;

// -------------------------------
// NULL E UNDEFINED
// -------------------------------
let semValor = null;      // valor vazio proposital
let naoDefinido;          // undefined (não recebeu valor)

// -------------------------------
// ARRAY (LISTA DE VALORES)
// -------------------------------
let frutas = ["maçã", "banana", "uva"];
let numeros = [1, 2, 3, 4, 5];

// -------------------------------
// OBJETO (CHAVE : VALOR)
// -------------------------------
let pessoa = {
  nome: "Carlos",
  idade: 30,
  profissao: "Dev"
};

// -------------------------------
// FUNÇÕES
// -------------------------------
let soma = function(a, b) {
  return a + b; // função tradicional guardada em variável
};

let multiplicar = (a, b) => a * b; // arrow function (forma moderna)

// -------------------------------
// TESTANDO NO CONSOLE
// -------------------------------
console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Cidade:", cidade);
console.log("Frutas:", frutas);
console.log("Objeto pessoa:", pessoa);
console.log("Soma 2+3 =", soma(2,3));
console.log("Multiplicar 4*5 =", multiplicar(4,5));

//-------------------------------
//Escopo de variável
//-------------------------------
if (true) {
  var x = 5;
}
console.log(x); // 5 - Variável global
if (true) {
  let y = 5;
}
console.log(y); // ReferenceError: y não está definido -- Variável local


