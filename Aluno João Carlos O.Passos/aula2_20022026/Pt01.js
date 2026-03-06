let frutas = [
    'Maçã', 'Banana', 'Morango', 'Uva', 'Laranja', 
    'Pêra', 'Manga', 'Melancia', 'Abacaxi', 'Kiwi', 
    'Cereja', 'Amora', 'Ameixa', 'Caju', 'Goiaba', 
    'Limão', 'Mamão', 'Melão', 'Pêssego', 'Pitaya', 'Carambola'
];
// A)
console.log("Posição 0:", frutas[0]);
console.log("Posição 7:", frutas[7]);
console.log("Posição 11:", frutas[11]);
console.log("Posição 15:", frutas[15]);
console.log("Posição 18:", frutas[18]);
console.log("Posição 20:", frutas[20]);

// B)
console.log("Penúltima:", frutas[frutas.length - 2]);
console.log("Última:", frutas[frutas.length - 1]);

// C)
console.log("Total de elementos:", frutas.length);

// D)
frutas.push('Jabuticaba');

// E)
console.log("--- Lista Completa ---");
for (let i = 0; i < frutas.length; i++) {
    console.log(`Posição ${i}: ${frutas[i]}`);
}