/* ===================================================
FUNÇÕES BÁSICAS
=================================================== */

// Função simples, precisa ser invocada
function primeiraFuncao() {
    console.log("Olá"); // Atenção: precisa de aspas na string
}
primeiraFuncao(); // Chamada da função


// Função com parâmetro
function dizerNome(nome) {
    console.log("O nome é: " + nome); // usa o parâmetro passado
}

dizerNome("Ana");
dizerNome("Pedro");

var nomeDeAlguem = "João";
dizerNome(nomeDeAlguem); // também aceita variável


/* ===================================================
FUNÇÃO COM RETORNO
=================================================== */
function soma(a, b) {
    var soma = a + b;
    return soma; // retorna valor para ser usado
}

var somaUm = soma(2, 5);
console.log(somaUm); // 7

var somaDois = soma(5, 5);
console.log(somaDois); // 10


/* ===================================================
FUNÇÃO QUE ALTERA OBJETOS
=================================================== */
function minhaFuncao(objeto) {
    objeto.make = "Toyota"; // altera propriedade do objeto
}

var meucarro = { make: "Honda", model: "Accord", year: 1998 };
var x = meucarro.make; // "Honda"

minhaFuncao(meucarro);
var y = meucarro.make; // "Toyota"


/* ===================================================
FUNÇÃO ANÔNIMA
=================================================== */
var square = function(numero) {
    return numero * numero;
};
var resultado = square(4); // 16
console.log(resultado);


/* ===================================================
FUNÇÃO RECURSIVA
=================================================== */
// Calcula fatorial de forma recursiva
var fatorial = function fac(n) {
    return n < 2 ? 1 : n * fac(n - 1);
};
console.log(fatorial(3)); // 6


/* ===================================================
FUNÇÃO MAP PERSONALIZADA
=================================================== */
function map(f, a) {
    var result = []; // Cria um novo array
    for (var i = 0; i != a.length; i++) {
        result[i] = f(a[i]);
    }
    return result;
}


/* ===================================================
FUNÇÃO RECURSIVA PARA VÁRIOS FATORIAIS
=================================================== */
function fatorial(n) {
    if (n === 0 || n === 1) return 1;
    else return n * fatorial(n - 1);
}

var a = fatorial(1); // 1
var b = fatorial(2); // 2
var c = fatorial(3); // 6
var d = fatorial(4); // 24
var e = fatorial(5); // 120


/* ===================================================
ESCOPO DE VARIÁVEIS EM FUNÇÕES
=================================================== */
// Variáveis dentro de funções não são acessíveis fora
// Funções podem acessar variáveis globais

var num1 = 20, num2 = 3, nome = "Chamahk";

function multiplica() {
    return num1 * num2;
}
console.log(multiplica()); // 60

// Função aninhada
function getScore() {
    var num1 = 2, num2 = 3;

    function add() {
        return nome + " scored " + (num1 + num2);
    }

    return add();
}
console.log(getScore()); // "Chamahk scored 5"


/* ===================================================
EXEMPLO PRÁTICO: USO DE FUNÇÕES COM STRINGS E CONSOLE
=================================================== */
function aperteAqui() {
    // alert("ola");
    console.log("Olá");

    const firstName = "Ane";
    const lastName = "Eliza";
    const names = "ana,paulo,joão";
    const number = "10";

    // Concatenando strings (forma antiga)
    console.log("Meu nome é " + firstName + " " + lastName);

    // Template string + manipulação de letras
    console.log(`Meu nome é ${firstName.toUpperCase()} ${lastName.toLowerCase()}`);

    // Quantidade de caracteres na string
    console.log("John's cat".length); // 10

    // Transformando string em array
    console.log(names.split(",")); // ["ana", "paulo", "joão"]

    // Soma com número (concatenando string + número)
    console.log(number + 10); // "1010" → porque number é string
}
