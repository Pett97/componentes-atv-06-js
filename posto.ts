import { Combustivel } from "./combustivel";

export class Posto {
   constructor(
      public nomePosto: string, public gasolina: Combustivel, public etanol: Combustivel
   ) { }

   public sugereCombustivel(): { tipoCombustivel: string, valorPorcentagem: number } {

      const resultado: number = this.etanol.precoCombustivel / this.gasolina.precoCombustivel
      resultado.toFixed(2);

      if (resultado <= 0.7) {
         return { tipoCombustivel: this.etanol.tipoCombustivel, valorPorcentagem: resultado };
      }
      return { tipoCombustivel: this.gasolina.tipoCombustivel, valorPorcentagem: resultado };
   }
}