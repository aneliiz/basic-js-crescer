/* ===================================================
VARIÁVEIS BÁSICAS
=================================================== */
let n1 = 10; // number inteiro
let n2 = 2;  // number inteiro
let n3 = "3"; // string

// Exibindo valores no documento
document.write(`n1: ${n1} <br>`);
document.write(`n2: ${n2} <br>`);
document.write(`n3: ${n3} <br>`);


/* ===================================================
OPERADORES MATEMÁTICOS
=================================================== */
console.log(n1 + n2); // soma → 12
console.log(n1 - n2); // subtração → 8
console.log(n1 * n2); // multiplicação → 20
console.log(n1 / n2); // divisão → 5
console.log(n1 % n2); // resto → 0


/* ===================================================
OPERADORES DE COMPARAÇÃO
=================================================== */
console.log(n2 == n3);  // true → compara apenas valor
console.log(n2 === n3); // false → compara valor e tipo
console.log(n2 !== n3); // true → não idêntico
console.log(n2 != n3);  // false → valores são iguais


/* ===================================================
BOOLEANOS
=================================================== */
let a = true;
let b = false;

console.log(a && b); // false → E (and)
console.log(a || b); // true → OU (or)
console.log(!a);     // false → NÃO (not)
console.log(!b);     // true → NÃO (not)

console.log(2 == 3); // false


/* ===================================================
NULL e UNDEFINED
=================================================== */
const i = null;       // vazio, ausência de valor
const j = undefined;  // não definido


/* ===================================================
OUTROS OPERADORES
=================================================== */
// Matemáticos
var sum = 10 + 5;          // 15
var subtraction = 20 - 8;  // 12
var multiplication = 3 * 6; // 18
var division = 15 / 3;     // 5
var remainder = 10 % 3;    // 1

// Atribuição
var x = 5;
x += 3; // 8
x -= 2; // 6
x *= 4; // 24
x /= 6; // 4
x %= 3; // 1

// Comparação
var c = 10;
var d = 5;
console.log(c == d);  // false
console.log(c != d);  // true
console.log(c > d);   // true
console.log(c < d);   // false
console.log(c >= d);  // true
console.log(c <= d);  // false


/* ===================================================
OPERADORES LÓGICOS (NA PRÁTICA)
=================================================== */
var age = 25;
var hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("Pode dirigir!");
}

var grade = 7;
var attendance = 80;

if (grade >= 7 || attendance >= 75) {
  console.log("Aprovado!");
}


/* ===================================================
BOOLEAN: PRIMITIVO vs OBJETO
=================================================== */
// Boolean primitivo → true/false simples
let isActive = true;
console.log(typeof isActive); // "boolean"

// Boolean objeto → (NÃO usar!)
let objBool = new Boolean(false);
console.log(typeof objBool); // "object"
console.log(objBool);        // [Boolean: false]
// Mesmo guardando "false", como é objeto → é truthy!
