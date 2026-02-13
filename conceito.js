// Criar objetos sempre com const
const aluno = {
  nome: "Nathália Nascimento Reis",
  idade: 18,
  vivo: true,
};

console.log(aluno);
console.log(aluno.nome);

console.log(
  `Meu nome é ${aluno.nome}, tenho ${aluno.idade} anos e ainda estou ${aluno.vivo ? "vivo" : "morto"}`,
);

class Pizza {
  constructor(base, molho, cobertura, queijo) {
    this.base = base;
    this.molho = molho;
    this.cobertura = cobertura;
    this.queijo = queijo;
  }
  
  trocarCobertura(novaCobertura) {
      this.cobertura = novaCobertura;
      return `Cobertura trocada com sucesso!`;
    }
    
    descricao() {
      return `Pizza com base de ${this.base}, molho ${this.molho}, cobertura de ${this.cobertura} com queijo ${this.queijo}`;
    }
}
