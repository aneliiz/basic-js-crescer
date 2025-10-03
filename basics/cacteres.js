/* ===================================================
CARACTERES DE ESCAPE EM STRINGS
===================================================

- Em JavaScript, usamos a barra invertida "\" para escapar caracteres especiais.
- "Escapar" = dizer para o JS que aquele caractere não deve ser interpretado normalmente.

Casos comuns:
  \" → permite usar aspas duplas dentro de strings
  \\ → insere uma barra invertida
  \n → quebra de linha
  \ (no final da linha) → continua a string na próxima linha (deprecated → uso moderno é com template strings `...`)
*/


// Exemplo 1: usando aspas dentro de uma string
var quote = "Ele lê \"The Cremation of Sam McGee\" de R.W. Service.";
console.log(quote);
// Saída: Ele lê "The Cremation of Sam McGee" de R.W. Service.


// Exemplo 2: inserindo barra invertida
var home = "c:\\temp";
console.log(home);
// Saída: c:\temp


// Exemplo 3: quebrando linha com barra invertida (não recomendado, é obsoleto)
var str = "esta string \
está quebrada \
em várias\
linhas.";
console.log(str);
// Saída: esta string está quebrada em várias linhas.


// Exemplo 4: quebra de linha com \n
var poema = "Rosas são vermelhas\n\
Violetas são azuis,\n\
Esse seu sorriso\n\
é o que me seduz. (Lucas Pedrosa)";
console.log(poema);
/*
Saída:
Rosas são vermelhas
Violetas são azuis,
Esse seu sorriso
é o que me seduz. (Lucas Pedrosa)
*/
