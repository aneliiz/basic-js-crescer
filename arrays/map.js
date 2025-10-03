/* ===================================================
MAP → transforma arrays
===================================================

- O map serve para transformar arrays.
- Ele NÃO muda o array original, cria um novo.
- Você diz como transformar cada item, e ele faz isso para todos.

Imagine que você tem uma caixa com coisas (array).
O map pega cada coisa, aplica uma transformação
e devolve uma nova caixa com os resultados.

.map() de array → cria uma nova lista baseada em outra.
 Importante:
Map (estrutura de dados) é outra coisa → guarda pares chave→valor,
diferente do método .map() de arrays.
*/


// Exemplo 1: transformar números em sucos
let carrots = [1, 2, 3];
let juices = carrots.map(function(carrots) {
  return carrots + " juice";
});
console.log(juices); 
// ["1 juice", "2 juice", "3 juice"]


// Exemplo 2: dobrar números
let number = [1, 2, 3, 4];
let doubled = number.map(function(number) {
  return number * 2;
});
console.log(doubled); 
// [2, 4, 6, 8]

// Exemplo 3: versão simplificada (arrow function)
let doubledNum = number.map(n => n * 2);
console.log(doubledNum); 
// [2, 4, 6, 8]



/* ===================================================
SET → coleção de valores únicos
===================================================

- Set = coleção de valores únicos em JavaScript.
- Não permite repetição de valores.
- Métodos úteis:
  .add() → adiciona valor
  .has() → verifica se existe
  .delete() → remove valor
  .size → quantidade de itens

Boa prática: usar Set para remover duplicados de listas.
*/


// Exemplo 1: remover nomes repetidos de uma lista
let names = ["Ana", "João", "Ana", "Maria", "João"];
let uniqueNames = new Set(names);
console.log(uniqueNames); 
// Set(3) { 'Ana', 'João', 'Maria' }


// Exemplo 2: criando Set vazio
let mySet = new Set();


// Exemplo 3: criando Set já com valores
let fruits = new Set(["apple", "banana", "grape"]);
console.log(fruits); 
// Set(3) { 'apple', 'banana', 'grape' }


// Adicionando valores
fruits.add("orange");
fruits.add("apple"); // não adiciona, já existe
console.log(fruits); 
// Set(4) { 'apple', 'banana', 'grape', 'orange' }


// Verificando valores
console.log(fruits.has("banana"));     // true
console.log(fruits.has("watermelon")); // false


