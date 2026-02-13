function Smartphone(marca, modelo, anoLancamento) {
    this.marca = marca;
    this.modelo = modelo;
    this.anoLancamento = anoLancamento;
};

celular1 = new Smartphone('Iphone', 'Plux x2', 2020);
celular2 = new Smartphone('Samsung', 'Pink456', 2026);

console.log(`A marca ${celular2.marca} lançou em ${celular2.anoLancamento} o celular ${celular2.modelo}`);
console.log(`A marca ${celular1.marca} lançou em ${celular1.anoLancamento} o celular ${celular1.modelo}`);

celular2.anoLancamento = celular2.anoLancamento - 5;
console.log(`A marca ${celular2.marca} lançou em ${celular2.anoLancamento} o celular ${celular2.modelo}`);

celular1.marca = 'Motorola';
celular1.modelo = 'G22';
console.log(`A marca ${celular1.marca} lançou em ${celular1.anoLancamento} o celular ${celular1.modelo}`);
