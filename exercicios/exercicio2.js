function Filme(titulo, diretor, anoLancamento) {
    this.titulo = titulo;
    this.diretor = diretor;
    this.anoLancamento = anoLancamento;
}

const filme1 = new Filme('Before Sunrise', 'Richard Linklater', 1995);
const filme2 = new Filme('Before Sunset', 'Richard Linklater', 2004);

console.log(`O melhor filme do mundo é ${filme1.titulo} do ano de ${filme1.anoLancamento}, pelo diretor ${filme1.diretor}`);

filme2.diretor = 'Madonna';
filme2.anoLancamento = filme2.anoLancamento++;

console.log(`A estreia de ${filme2.titulo}, por ${filme2.diretor}, foi adiado para ${filme2.anoLancamento}`);
