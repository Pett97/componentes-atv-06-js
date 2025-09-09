export class Combustivel {
  constructor(tipo, preco) {
    this._tipo = tipo;
    this._preco = preco;
  }

  get tipo() {
    return this._tipo;
  }

  get preco() {
    return this._preco;
  }
}