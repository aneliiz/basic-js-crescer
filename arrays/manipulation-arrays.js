// ===================================================
// toString() -> converte um array em uma string separada por vírgulas
// ===================================================
let colors = ['green', 'yellow', 'blue'];
console.log(colors.toString()); // "green,yellow,blue"


// ===================================================
// join() -> combina todos os elementos do array em uma string
// ===================================================
let color = ['green', 'yellow', 'blue'];
console.log(color.join('-')); // "green-yellow-blue"


// ===================================================
// concat() -> combina dois arrays e retorna um novo array
// ===================================================
let initialNumbers = [1, 2, 3];
let finalNumbers = [4, 5, 6];
let unidos = initialNumbers.concat(finalNumbers);
console.log(unidos); // [1, 2, 3, 4, 5, 6]


// ===================================================
// push() -> adiciona itens ao final do array (altera o array original)
// ===================================================
let browsers = ['chrome', 'firefox', 'edge'];
browsers.push('safari', 'opera mini');
console.log(browsers); 
// ["chrome", "firefox", "edge", "safari", "opera mini"]


// ===================================================
// pop() -> remove o último item de um array e o retorna
// ===================================================
let browsers2 = ['chrome', 'firefox', 'edge'];
browsers2.pop(); // remove "edge"
console.log(browsers2); // ["chrome", "firefox"]


// ===================================================
// shift() -> remove o primeiro item de um array e o retorna
// ===================================================
let browsers3 = ['chrome', 'firefox', 'edge'];
browsers3.shift(); // remove "chrome"
console.log(browsers3); // ["firefox", "edge"]


// ===================================================
// unshift() -> adiciona um ou vários itens no início do array
// ===================================================
let browsers4 = ['chrome', 'firefox', 'edge'];
browsers4.unshift('safari');
console.log(browsers4); 
// ["safari", "chrome", "firefox", "edge"]


// ===================================================
// splice() -> adiciona, remove ou substitui elementos
// ===================================================

// Exemplo 1: remover elementos
let colors2 = ['verde', 'amarelo', 'azul', 'roxo'];
colors2.splice(0, 3);
console.log(colors2); // ["roxo"]

// Exemplo 2: remover do índice 3 até o final
let colors3 = ['verde', 'amarelo', 'azul', 'roxo'];
colors3.splice(3);
console.log(colors3); // ["verde", "amarelo", "azul"]

// Exemplo 3: remover e substituir por novos
let schedule = ['Eu', 'tenho', 'um', 'compromisso', 'amanhã'];
schedule.splice(0, 4, 'Nós', 'vamos', 'nadar');
console.log(schedule); 
// ["Nós", "vamos", "nadar", "amanhã"]

// Exemplo 4: adicionar elementos sem remover (deleteCount = 0)
let schedule2 = ['Eu', 'tenho', 'um', 'compromisso', 'com'];
schedule2.splice(5, 0, 'alguns', 'clientes', 'amanhã');
console.log(schedule2); 
// ["Eu", "tenho", "um", "compromisso", "com", "alguns", "clientes", "amanhã"]


// ===================================================
// slice() -> retorna uma cópia parcial de um array (não altera o original)
// ===================================================
let numbers = [1, 2, 3, 4];
let subArray = numbers.slice(0, 3); 
console.log(subArray); // [1, 2, 3]
console.log(numbers);  // [1, 2, 3, 4] (inalterado)


// ===================================================
// split() -> divide uma string em array
// ===================================================
let nameStr = 'Bolaji';
console.log(nameStr.split()); // ["Bolaji"]

let nameStr2 = 'Olá, meu nome é Bolaji, e eu sou dev.';
console.log(nameStr2.split(',', 2)); 
// ["Olá", " meu nome é Bolaji"]


// ===================================================
// indexOf() -> retorna o índice do item encontrado, ou -1 se não existir
// ===================================================
let fruits = ['maçã', 'laranja', false, 3];
console.log(fruits.indexOf('laranja')); // 1
console.log(fruits.indexOf(3)); // 3
console.log(fruits.indexOf(null)); // -1


// ===================================================
// lastIndexOf() -> igual ao indexOf, mas procura da direita para a esquerda
// ===================================================
let fruits2 = ['apple', 'orange', false, 3, 'apple'];
console.log(fruits2.lastIndexOf('apple')); // 4


// ===================================================
// filter() -> retorna itens que passam em um teste lógico
// ===================================================
let numbersFilter = [1, 2, 3, 4, 5];
let pares = numbersFilter.filter((n) => n % 2 === 0);
console.log(pares); // [2, 4]
