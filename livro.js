/*
Exercício 2 - Banco de Dados de Livros
*/

const livros = [
    {
        titulo: "O Alquimista",
        autor: "Paulo Coelho",
        ano: 1988,
        paginas: 208,
        sinopse: "Um jovem pastor viaja em busca de um tesouro.",
        preco: 42.90
    },
    {
        titulo: "A Culpa é das Estrelas",
        autor: "John Green",
        ano: 2012,
        paginas: 313,
        sinopse: "História de amor entre dois adolescentes com câncer.",
        preco: 39.90
    },
    {
        titulo: "Percy Jackson e o Ladrão de Raios",
        autor: "Rick Riordan",
        ano: 2005,
        paginas: 400,
        sinopse: "Um garoto descobre que é filho de um deus grego.",
        preco: 45.90
    },
    {
        titulo: "O Sol é Para Todos",
        autor: "Harper Lee",
        ano: 1960,
        paginas: 336,
        sinopse: "Uma criança aprende sobre justiça e preconceito.",
        preco: 38.50
    },
    {
        titulo: "O Nome do Vento",
        autor: "Patrick Rothfuss",
        ano: 2007,
        paginas: 662,
        sinopse: "A história do lendário mago Kvothe.",
        preco: 59.90
    },
    {
        titulo: "O Menino do Pijama Listrado",
        autor: "John Boyne",
        ano: 2006,
        paginas: 224,
        sinopse: "Amizade entre dois meninos durante a Segunda Guerra.",
        preco: 36.90
    },
    {
        titulo: "E o Vento Levou",
        autor: "Margaret Mitchell",
        ano: 1936,
        paginas: 1037,
        sinopse: "História de amor durante a Guerra Civil Americana.",
        preco: 79.90
    },
    {
        titulo: "O Morro dos Ventos Uivantes",
        autor: "Emily Brontë",
        ano: 1847,
        paginas: 416,
        sinopse: "Uma história intensa de amor e vingança.",
        preco: 44.90
    },
    {
        titulo: "A Revolução dos Bichos",
        autor: "George Orwell",
        ano: 1945,
        paginas: 152,
        sinopse: "Os animais tomam conta da fazenda.",
        preco: 29.90
    },
    {
        titulo: "It: A Coisa",
        autor: "Stephen King",
        ano: 1986,
        paginas: 1104,
        sinopse: "Um grupo de crianças enfrenta um palhaço aterrorizante.",
        preco: 69.90
    }
];

// ====================== FUNÇÕES ======================

// 1. Salvar em JSON
function salvarJSON() {
    const fs = require('fs');
    fs.writeFileSync('livros.json', JSON.stringify(livros, null, 2));
    console.log("✅ Arquivo livros.json criado com sucesso!");
}

// 2. Ler do JSON
function lerJSON() {
    const fs = require('fs');
    try {
        const data = fs.readFileSync('livros.json', 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
}

// 3. Mostrar os livros
function mostrar() {
    console.log("\n=== LISTA DE LIVROS ===\n");
    livros.forEach(livro => {
        console.log("Título: " + livro.titulo);
        console.log("Autor: " + livro.autor);
        console.log("Ano: " + livro.ano);
        console.log("Preço: R$ " + livro.preco);
        console.log("-----------------------------");
    });
}

// 4. Adicionar novo livro
function adicionar(titulo, autor, ano, paginas, sinopse, preco) {
    livros.push({ titulo, autor, ano, paginas, sinopse, preco });
    console.log("✅ Livro adicionado: " + titulo);
    salvarJSON();
}

// 5. Filtrar por preço menor que 50
function filtrarPreco() {
    console.log("\n=== LIVROS COM PREÇO MENOR QUE R$ 50 ===");
    const baratos = livros.filter(l => l.preco < 50);
    baratos.forEach(l => {
        console.log(l.titulo + " - R$ " + l.preco);
    });
}

// 6. Aplicar desconto de 10%
function aplicarDesconto() {
    livros.forEach(livro => {
        livro.preco = Number((livro.preco * 0.9).toFixed(2));
    });
    console.log("✅ Desconto de 10% aplicado em todos os livros!");
    salvarJSON();
}

// ====================== EXECUTAR ======================

salvarJSON();
mostrar();
filtrarPreco();

adicionar("Duna", "Frank Herbert", 1965, 412, "História no planeta deserto.", 67.90);

aplicarDesconto();

console.log("\n✅ Exercício finalizado! Agora abra o arquivo livros.json");