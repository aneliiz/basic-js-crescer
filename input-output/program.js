/* ===================================================
LEITURA DE DADOS DE UM ARQUIVO
=================================================== */
// Importa o módulo 'fs' para ler arquivos
let input = require('fs').readFileSync('entrada.txt', 'utf8');

// Separa o conteúdo do arquivo em linhas
let lines = input.split('\n'); // quebra de linha → cria array de strings


/* ===================================================
OBTENDO VALORES (ENTRADA)
=================================================== */
// Shift remove e retorna o primeiro elemento do array
let valor1 = lines.shift(); // pega a primeira linha
let valor2 = lines.shift(); // pega a segunda linha


/* ===================================================
PROCESSAMENTO
=================================================== */
// Converte string para número inteiro
let v1 = parseInt(valor1); // parseFloat → converte para decimal
let v2 = parseInt(valor2);

// Calcula a soma
let soma = v1 + v2;


/* ===================================================
SAÍDA
=================================================== */
// Exibe resultado no console
// Interpolação com template string é a melhor prática
console.log(`Resultado: ${soma}`);

// Outras formas possíveis de exibir:
// console.log('Você digitou o valor', valor1);
// console.log(valor1);
// console.log(`Você digitou o valor ${valor1}`);
