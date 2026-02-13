function Restaurante(nome, tipoCozinha, localizacao) {
    this.nome = nome;
    this.tipoCozinha = tipoCozinha;
    this.localizacao = localizacao;
};

const restaurante1 = new Restaurante('Fest Pizza', 'Pizzaria', 'Valinhos');
const restaurante2 = new Restaurante('Giovanetti', 'Popular', 'Campinas');

console.log(`O restaurante ${restaurante1.nome} acaba de abrir suas portas em ${restaurante1.localizacao}, com uma cozinha de tipo ${restaurante1.tipoCozinha}`);
console.log(`O restaurante ${restaurante2.nome} acaba de abrir suas portas em ${restaurante2.localizacao}, com uma cozinha de tipo ${restaurante2.tipoCozinha}`);

restaurante2.localizacao = 'Sumaré';
restaurante2.tipoCozinha = 'Podrão';

console.log(`O restaurante ${restaurante2.nome} acaba de abrir suas portas em ${restaurante2.localizacao}, com uma cozinha de tipo ${restaurante2.tipoCozinha}`);
