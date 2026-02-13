function Videogame(titulo, desenvolvedor, plataforma) {
    this.titulo = titulo;
    this.desenvolvedor = desenvolvedor;
    this.plataforma = plataforma;
}

const jogo1 = new Videogame('It Takes Two', 'Hazelight Studios', 'Playstation 5');
const jogo2 = new Videogame('Danganronpa', 'Spike Chansoft','Windows')

console.log(`O novo sucesso ${jogo1.titulo}, lançado para ${jogo1.plataforma}, foi desenvolvido por ${jogo1.desenvolvedor}`);
console.log(`O novo sucesso ${jogo2.titulo}, lançado para ${jogo2.plataforma}, foi desenvolvido por ${jogo2.desenvolvedor}`);

jogo1.plataforma = 'Nintendo Switch';
jogo2.titulo = 'Danganronpa Ultra Despair Girls';

console.log(`O novo sucesso ${jogo1.titulo}, lançado para ${jogo1.plataforma}, foi desenvolvido por ${jogo1.desenvolvedor}`);
console.log(`O novo sucesso ${jogo2.titulo}, lançado para ${jogo2.plataforma}, foi desenvolvido por ${jogo2.desenvolvedor}`);