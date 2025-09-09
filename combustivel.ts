import { TipoCombustivel } from "./tipo-combustivel.enum";

export class Combustivel {
   constructor(
      private tipo: TipoCombustivel,
      private preco: number
   ) { }

   public get tipoCombustivel(): string {
      return this.tipo;
   }

   public get precoCombustivel(): number {
      return this.preco;
   }
}
