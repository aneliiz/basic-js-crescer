/* ===================================================
CONCATENAÇÃO DE STRINGS
=================================================== */

// Usando o operador +
let name = "André";
let lastName = "Silva";
let fullName = "Meu nome completo é: " + name + " " + lastName;
console.log(fullName); // Meu nome completo é: André Silva

// Usando +=
let names = "André";
let greetings = "Seja bem-vindo ";
greetings += names;
console.log(greetings); // Seja bem-vindo André

/* ===================================================
INTERPOLAÇÃO DE STRINGS
=================================================== */
let userName = "André";
let welcomeMessage = `Seja bem-vindo ${userName}`;
console.log(welcomeMessage); // Seja bem-vindo André

/* ===================================================
PROPRIEDADE LENGTH
=================================================== */
let word = "alura";
console.log(word.length); // 5

/* ===================================================
MÉTODO charAt()
=================================================== */
console.log("alura".charAt(3)); // r

/* ===================================================
MÉTODO indexOf()
=================================================== */
const school = "Alura";
console.log(school.indexOf("a")); // 4

/* ===================================================
MÉTODOS toUpperCase() e toLowerCase()
=================================================== */
const platform = "alura";
console.log(platform.toUpperCase()); // ALURA
console.log(platform.toLowerCase()); // alura

/* ===================================================
MÉTODO substr()
=================================================== */
let sentence = "Mergulhando em tecnologia.";
console.log(sentence.substr(0, 11)); // Mergulhando

/* ===================================================
MÉTODO slice()
=================================================== */
let phrase = "Mergulhando em tecnologia.";
console.log(phrase.slice(0, 11)); // Mergulhando

/* ===================================================
MÉTODO replace()
=================================================== */
let clientName = "André";
let message = "Olá, sr. nomeusurario, informamos que a partir da presente data o senhor tem 50% de desconto em nossa loja.";
console.log(message.replace("nomeusurario", clientName));
// Resultado: Olá, sr. André, informamos que a partir da presente data o senhor tem 50% de desconto em nossa loja.

/* ===================================================
MÉTODO concat()
=================================================== */
let newString = "Programe nas principais linguagens e plataformas. Explore linguagens como ";
console.log(newString.concat("JavaScript,").concat(" Python,").concat(" e C#."))
// Resultado: Programe nas principais linguagens e plataformas.
