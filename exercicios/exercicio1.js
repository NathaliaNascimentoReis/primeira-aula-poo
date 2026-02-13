function Livro(titulo, autor, ano) {
    this.titulo = titulo;
    this.autor = autor;
    this.ano = ano;
}

const livro1 = new Livro('O Alquimista', 'Pedro Coelho', 1988);
const livro2 = new Livro('A Revolução dos Bichos', 'George Orwell', 1945)

console.log(`O livro mais vendido na Bienal foi ${livro1.titulo} de ${livro1.autor}, lançado em ${livro1.ano}`);

livro2.ano = livro2.ano + 1;
console.log(livro2.ano);

livro2.titulo = 'Lolakdadlla';
console.log(livro2.titulo);
