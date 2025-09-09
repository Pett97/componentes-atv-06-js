import { Combustivel } from "./combustivel.mjs";

export class Posto {
  constructor(nomePosto, gasolina, etanol) {
    this._nomePosto = nomePosto;
    this._gasolina = new Combustivel(gasolina.tipo, gasolina.preco);
    this._etanol = new Combustivel(etanol.tipo, etanol.preco);
  }

  get nome() {
    return this._nomePosto;
  }

  get gasolina() {
    return this._gasolina;
  }

  get etanol() {
    return this._etanol;
  }

  sugereCombustivel() {
    let calculo = (this._etanol.preco / this._gasolina.preco).toFixed(2);
    if (calculo <= 0.7) {
      return { tipoCombustivel: this._etanol.tipo, porcentagem: calculo };
    }
    return { tipoCombustivel: this._gasolina.tipo, porcentagem: calculo };
  }
}
