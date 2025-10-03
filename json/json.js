/* ===================================================
EXEMPLO DE OBJETO LITERAL COMPLEXO
=================================================== */

const superHeroes = {
  squadName: "Super hero squad",    
  homeTown: "Metro City",           
  formed: 2016,                     
  secretBase: "Super tower",       
  active: true,                     
  members: [                       
    {
      name: "Molecule Man",
      age: 29,
      secretIdentity: "Dan Jukes",
      powers: ["Radiation resistance", "Turning tiny", "Radiation blast"]
    },
    {
      name: "Madame Uppercut",
      age: 39,
      secretIdentity: "Jane Wilson",
      powers: ["Million tonne punch", "Damage resistance", "Superhuman reflexes"]
    },
    {
      name: "Eternal Flame",
      age: 1000000,
      secretIdentity: "Unknown",
      powers: ["Immortality", "Heat Immunity", "Inferno", "Teleportation", "Interdimensional travel"]
    }
  ]
};

/* ===================================================
ACESSANDO PROPRIEDADES DO OBJETO
=================================================== */

// Acessando array de poderes de um membro específico
console.log(superHeroes["members"][1]["powers"][2]); // "Superhuman reflexes"

// Acessando nome do primeiro membro
console.log(superHeroes["members"][0].name); // "Molecule Man"

// Acessando propriedade direta do objeto
console.log(superHeroes.squadName); // "Super hero squad"

/* ===================================================
DICAS DE ACESSO
=================================================== */
// Você pode acessar propriedades de duas formas:
// 1. Dot notation: objeto.propriedade
// 2. Bracket notation: objeto["propriedade"]
// - Dot notation é mais simples e comum.
// - Bracket notation é útil quando a chave é dinâmica ou contém caracteres especiais.
