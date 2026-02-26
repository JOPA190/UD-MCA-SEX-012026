let produto = {
    nome: 'Teclado Mecânico',
    cor: 'Preto',
    preco: 250.00,
    estoque: 50
};

// A)
console.log("Nome:", produto.nome);

// B)
console.log("Preço (via colchetes):", produto['preco']);

// C)
produto.estoque = 80;

// D)
console.log("Objeto completo:", produto);