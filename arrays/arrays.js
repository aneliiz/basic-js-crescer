// ===================================================
// ARRAYS
// ===================================================

// Criando um array simples
var arr = ["este é o primeiro elemento", "this is the second element"];

console.log(arr[0]); // exibe 'este é o primeiro elemento'
console.log(arr[1]); // exibe 'this is the second element'
console.log(arr[arr.length - 1]); // exibe o último elemento do array ('this is the second element')


// ===================================================
// ACESSANDO PROPRIEDADES COM NOMES DIFÍCEIS
// ===================================================

// Se o nome da propriedade não for um identificador válido, não dá para usar o ponto
// Exemplo: "3d" não pode ser acessado com renderer.3d (erro de sintaxe)
// Correto:
renderer['3d'].setTexture(model, 'character.png');


// ===================================================
// ARRAYS COM ÍNDICES VAZIOS
// ===================================================

// Criando um array e adicionando um item em uma posição específica
var frutas = ["apple", "banana", "orange"];
frutas[5] = "mango";

console.log(frutas[5]); // 'mango'
console.log(Object.keys(frutas)); // ['0', '1', '2', '5']
console.log(frutas.length); // 6 (índices "pulados" contam no length)


// ===================================================
// DEFININDO O TAMANHO DE UM ARRAY
// ===================================================
frutas.length = 10; // altera manualmente o tamanho do array
console.log(Object.keys(frutas)); // ['0', '1', '2', '5']
console.log(frutas.length); // 10


// ===================================================
// ARRAY LITERAL
// ===================================================

// Um array literal é uma lista de zero ou mais expressões, entre colchetes []
var myList = [, "home", , "school"]; 
// myList[0] e myList[2] são undefined


// ===================================================
// REMOVENDO ITENS DE UM ARRAY COM SPLICE
// ===================================================

var vegetables = ["Cabbage", "Turnip", "Radish", "Carrot"];
console.log(vegetables); 
// ["Cabbage", "Turnip", "Radish", "Carrot"]

var pos = 1; // posição inicial
var n = 2;   // quantidade de itens para remover

var itensRemovidos = vegetables.splice(pos, n);
// splice altera o array original, removendo os itens

console.log(vegetables);     
// ['Cabbage', 'Carrot']  -> itens removidos do array original

console.log(itensRemovidos); 
// ['Turnip', 'Radish']  -> itens que foram removidos


// ===================================================
// UTILIZANDO UM ARRAY PARA TABULAR VALORES
// ===================================================

var values = [];
for (var x = 0; x < 10; x++) {
  values.push([2 ** x, 2 * x ** 2]);
}
console.table(values);
// Mostra uma tabela no console:
// 0  1   0
// 1  2   2
// 2  4   8
// 3  8   18
// 4  16  32
// 5  32  50
// 6  64  72
// 7  128 98
// 8  256 128
// 9  512 162


// ===================================================
// OBJETO LITERAL
// ===================================================

// Um objeto literal é uma lista de pares chave:valor, entre chaves {}
var sales = "Toyota";

function carType(name) {
  if (name == "Fiat") {
    return name;
  } else {
    return "Sorry, we don't sell " + name + " cars.";
  }
}

var car = {
  myCar: "Punto",              // chave simples
  getCar: carType("Fiat"),     // valor retornado de uma função
  special: sales,              // valor vindo de variável externa
};

console.log(car.myCar);    // Punto
console.log(car.getCar);   // Fiat
console.log(car.special);  // Toyota


// ===================================================
// OBJETO COM OBJETO INTERNO E CHAVE NUMÉRICA
// ===================================================
var car = { cars: { a: "Saab", b: "Jeep" }, 7: "Mazda" };

console.log(car.cars.b); // Jeep
console.log(car[7]);     // Mazda


// ===================================================
// REGEX LITERAL
// ===================================================

// Um regex literal é um padrão escrito entre barras
var re = /ab+c/;
