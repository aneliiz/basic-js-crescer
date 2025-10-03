/* ===================================================
EXEMPLO 1: CONDIÇÃO SIMPLES
=================================================== */

var vel = 70.0; // velocidade do carro
console.log(`A velocidade do seu carro é ${vel} km/h`);

// Se a velocidade for maior que 60 → MULTA
if (vel > 60) {
  console.log("Você ultrapassou a velocidade permitida. MULTADO!");
}

// Esse console.log() roda sempre, independente do if
console.log("Dirija sempre usando cinto de segurança!");



/* ===================================================
EXEMPLO 2: CONDIÇÃO COMPOSTA
=================================================== */

var pais = "Brasil";
console.log(`Vivendo em ${pais}`);

// Se for igual a "Brasil", é brasileiro. Caso contrário, estrangeiro.
if (pais == "Brasil") {
  console.log("Você é brasileiro!");
} else {
  console.log("Você é estrangeiro!");
}
