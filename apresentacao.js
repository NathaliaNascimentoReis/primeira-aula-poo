function Pessoa(nome, idade, cidade, profissao, hobbies) {
    this.nome = nome;
    this.idade = idade;
    this.cidade = cidade;
    this.profissao = profissao;
    this.hobbies = hobbies;
};

const pessoa1 = new Pessoa('Nathália Nascimento Reis', 18, 'Valinhos', 'Estudante', ['ler', 'jogar', 'Ouvir música']);

console.log(`Eu, ${pessoa1.nome}, tenho ${pessoa1.idade} anos, e moro em ${pessoa1.cidade}. Atualmente me ocupo como ${pessoa1.profissao}, e me divirto com as atividades: ${pessoa1.hobbies.join(", ")}`);
