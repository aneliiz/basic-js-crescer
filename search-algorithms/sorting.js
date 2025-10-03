/* ===================================================
MERGE SORT
=================================================== */
/*
- Algoritmo de ordenação que divide o array em duas metades recursivamente.
- Cada subarray terá apenas 1 elemento.
- Posteriormente combina as partes de maneira ordenada.
- Complexidade: O(n log n)
*/

function mergeSort(arr) {
  // Arrays com menos de 2 elementos já estão ordenados
  if (arr.length <= 1) return arr;

  // Divide o array em duas metades
  const meio = Math.floor(arr.length / 2);
  const esquerda = arr.slice(0, meio);
  const direita = arr.slice(meio);

  // Recursivamente ordena cada metade e combina
  return merge(mergeSort(esquerda), mergeSort(direita));
}

function merge(esquerda, direita) {
  let resultados = [];
  let indiceEsquerda = 0;
  let indiceDireita = 0;

  // Compara elementos dos arrays esquerda e direita e mescla em ordem
  while (indiceEsquerda < esquerda.length && indiceDireita < direita.length) {
    if (esquerda[indiceEsquerda] < direita[indiceDireita]) {
      resultados.push(esquerda[indiceEsquerda]);
      indiceEsquerda++;
    } else {
      resultados.push(direita[indiceDireita]);
      indiceDireita++;
    }
  }

  // Concatena elementos restantes
  return resultados
    .concat(esquerda.slice(indiceEsquerda))
    .concat(direita.slice(indiceDireita));
}

// Exemplo de uso:
const arrayMerge = [38, 27, 43, 3, 9, 82, 10];
const arrayMergeOrdenado = mergeSort(arrayMerge);
console.log("Merge Sort:", arrayMergeOrdenado); // [3, 9, 10, 27, 38, 43, 82]


/* ===================================================
QUICK SORT
=================================================== */
/*
- Escolhe um pivô e divide o array em três grupos:
  menor que pivô, igual ao pivô e maior que pivô.
- Ordena recursivamente os arrays menores e maiores.
- Complexidade média: O(n log n)
*/

function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  let esquerda = [];
  let direita = [];
  let igual = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < pivot) esquerda.push(arr[i]);
    else if (arr[i] > pivot) direita.push(arr[i]);
    else igual.push(arr[i]);
  }

  return quickSort(esquerda).concat(igual, quickSort(direita));
}

// Exemplo de uso:
const arrayQuick = [38, 27, 43, 3, 9, 82, 10];
const arrayQuickOrdenado = quickSort(arrayQuick);
console.log("Quick Sort:", arrayQuickOrdenado); // [3, 9, 10, 27, 38, 43, 82]


/* ===================================================
BUBBLE SORT
=================================================== */
/*
- Algoritmo simples de ordenação.
- Compara repetidamente pares adjacentes e troca se estiverem na ordem errada.
- Complexidade: O(n^2)
*/

function bubbleSort(arr) {
  let n = arr.length;
  let substituir;
  do {
    substituir = false;
    for (let i = 1; i < n; i++) {
      if (arr[i - 1] > arr[i]) {
        [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; // troca de posição
        substituir = true;
      }
    }
    n--;
  } while (substituir);
  return arr;
}

// Exemplo de uso:
const arrayBubble = [38, 27, 43, 3, 9, 82, 10];
const arrayBubbleOrdenado = bubbleSort(arrayBubble);
console.log("Bubble Sort:", arrayBubbleOrdenado); // [3, 9, 10, 27, 38, 43, 82]


/* ===================================================
SORT() DO JAVASCRIPT
=================================================== */
/*
- Ordena elementos de um array.
- Por padrão, converte valores em string e ordena lexicograficamente.
- Para números, passar uma função de comparação é essencial.
*/

let numeros = [40, 10, 101, 20];

// Ordenação padrão (como string, pode dar errado para números)
numeros.sort();
console.log("Sort padrão:", numeros); // [10, 101, 20, 40]

// Solução: função de comparação
numeros.sort((a, b) => a - b);
console.log("Sort numérico:", numeros); // [10, 20, 40, 101]

// Útil também para arrays de objetos, ordenando por atributo
