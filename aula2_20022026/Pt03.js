let inventario = [
    { nome: 'Monitor', preco: 1200, estoque: 15 },
    { nome: 'Mouse', preco: 150, estoque: 45 },
    { nome: 'Headset', preco: 300, estoque: 20 },
    { nome: 'Gabinete', preco: 500, estoque: 8 },
    { nome: 'Memória RAM', preco: 400, estoque: 30 },
    { nome: 'Processador', preco: 1800, estoque: 12 },
    { nome: 'Placa de Vídeo', preco: 3500, estoque: 5 },
    { nome: 'Fonte', preco: 450, estoque: 25 },
    { nome: 'SSD 1TB', preco: 600, estoque: 40 },
    { nome: 'Cabo HDMI', preco: 30, estoque: 100 }
];

// A)
console.log("Preço do 2º item:", inventario[1].preco);

// B)
console.log("Nome do 3º item:", inventario[2].nome);

// C)
console.log("Total de tipos de produtos:", inventario.length);

// D)
console.log("--- Nomes dos Produtos ---");
for (let i = 0; i < inventario.length; i++) {
    console.log(inventario[i].nome);
}

// E)
let totalEstoque = 0;
for (let i = 0; i < inventario.length; i++) {
    totalEstoque += inventario[i].estoque;
}
console.log("Estoque total somado:", totalEstoque);

// F)
let maiorEstoque = inventario[0];
for (let i = 1; i < inventario.length; i++) {
    if (inventario[i].estoque > maiorEstoque.estoque) {
        maiorEstoque = inventario[i];
    }
}
console.log("Produto com maior estoque:", maiorEstoque.nome, `(${maiorEstoque.estoque} unidades)`);