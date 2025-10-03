/* ===================================================
DO...WHILE → Executa pelo menos uma vez e depois verifica a condição
=================================================== */
var c = 1;
do {
    console.log(`passo ${c}`);
    c++;
} while (c <= 6);


/* ===================================================
WHILE → Executa enquanto a condição for verdadeira
=================================================== */
var c = 1;
while (c <= 6) {
    console.log(`passo ${c}`);
    c++; // pega o valor atual e soma 1
}

// "do" significa "faça" e "while" significa "enquanto"
// Faça algo enquanto a condição for verdadeira


/* ===================================================
FOR → Laço com inicialização, condição e incremento
=================================================== */
for (var c = 1; c <= 6; c++) {
    console.log(c);
}

// Sintaxe: for (inicialização; condição; atualização/incremento)


/* ===================================================
BREAK → Interrompe o loop antes de a condição ser falsa
=================================================== */
for (let i = 1; i < 10; i += 2) {
  if (i === 7) {
    break; // sai do laço
  }
  console.log('Número total de elefantes: ' + i);
}


/* ===================================================
FOR...IN → Itera sobre os índices ou chaves de um array ou objeto
=================================================== */
let fruta = ["maçã", "banana", "laranja"]; // array

for (let indice in fruta) {
    console.log(indice);          // mostra 0, 1, 2
    console.log(fruta[indice]);   // mostra maçã, banana, laranja
}

let pessoa = {nome: "Ane", idade: 25}; // objeto

for (let indice in pessoa) {
    console.log(indice);             // mostra "nome", "idade"
    console.log(pessoa[indice]);     // mostra "Ane", 25
}

// for...in → "para cada índice/chave dentro deste objeto, faça algo"


/* ===================================================
FOR...OF → Itera diretamente pelos valores de um array
=================================================== */
let frutas = ["maçã", "banana", "laranja"];

for (let fruta of frutas) {
    console.log(fruta); // mostra maçã, banana, laranja
}

// Dica:
// Se você quer só os valores → use for...of
// Se você precisa dos índices/chaves → use for...in
