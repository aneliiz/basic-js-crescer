/* ===================================================
BUSCA LINEAR
=================================================== */
/* 
- Examina cada elemento da lista sequencialmente.
- Para quando encontra o elemento ou chega ao fim da lista.
- Complexidade: O(n)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8];
const target = 7;

// Chamada das funções
const linearIndex = linearSearch(array, target);
const binaryIndex = binarySearch(array, target);

console.log(`Busca linear - Achou o elemento no index ${linearIndex}`);
console.log(`Busca binária - Achou o elemento no index ${binaryIndex}`);

// Função de busca linear
function linearSearch(array, target) {
    let index = -1; // Valor padrão se não encontrar
    let count = 0; // Contador de etapas

    for (let i = 0; i < array.length; i++) {
        count++;
        if (array[i] == target) {
            console.log(`A busca linear levou ${count} etapas`);
            index = i;
            break; // Para quando encontra
        }
    }
    return index;
}

/* ===================================================
RESUMO VISUAL - BUSCA LINEAR
=================================================== */
// Array: [1,2,3,4,5,6,7,8]
// Target: 7

/*
Etapa | i (posição verificada) | array[i] | Decisão
-----------------------------------------------------
  1   |          0            |    1     | 1 ≠ 7 → continua
  2   |          1            |    2     | 2 ≠ 7 → continua
  3   |          2            |    3     | 3 ≠ 7 → continua
  4   |          3            |    4     | 4 ≠ 7 → continua
  5   |          4            |    5     | 5 ≠ 7 → continua
  6   |          5            |    6     | 6 ≠ 7 → continua
  7   |          6            |    7     | 7 = 7 → achou!
*/

// Total de etapas: 7
// Índice encontrado: 6


/* ===================================================
BUSCA BINÁRIA
=================================================== */
/*
- Funciona apenas em listas ordenadas.
- Divide repetidamente a lista ao meio, comparando o elemento alvo.
- Elimina metade dos elementos restantes a cada iteração.
- Complexidade: O(log n)
*/

function binarySearch(array, target) {
    let firstIndex = 0; // primeiro índice
    let lastIndex = array.length - 1; // último índice
    let midIndex = 0; // índice do meio
    let count = 0; // contador de etapas

    while (lastIndex >= firstIndex) {
        count++;
        midIndex = Math.floor((firstIndex + lastIndex) / 2);

        if (target > array[midIndex]) {
            firstIndex = midIndex + 1; // metade direita
        } else if (target < array[midIndex]) {
            lastIndex = midIndex - 1; // metade esquerda
        } else {
            console.log(`A busca binária levou ${count} etapas`);
            return midIndex; // encontrou
        }
    }

    return -1; // não encontrou
}

/* ===================================================
RESUMO VISUAL - BUSCA BINÁRIA
=================================================== */
// Array: [1,2,3,4,5,6,7,8]
// Target: 7

/*
Etapa | firstIndex | lastIndex | midIndex | array[midIndex] | Decisão
-----------------------------------------------------------------------
  1   |     0      |     7     |     3    |       4         | 7 > 4 → metade direita
  2   |     4      |     7     |     5    |       6         | 7 > 6 → metade direita
  3   |     6      |     7     |     6    |       7         | Achou!
*/

// Total de etapas: 3
// Índice encontrado: 6







