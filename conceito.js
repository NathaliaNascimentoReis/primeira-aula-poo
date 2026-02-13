// Criar objetos sempre com const
const aluno = {
  nome: "Nathália Nascimento Reis",
  idade: 18,
  vivo: true,
};

console.log(aluno);
console.log(aluno.nome);

console.log(
  `Meu nome é ${aluno.nome}, tenho ${aluno.idade} anos e ainda estou ${aluno.vivo ? "vivo" : "morto"}`
);
