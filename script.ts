import readline from 'readline';
import { TipoCombustivel } from './tipo-combustivel.enum';
import { Combustivel } from './combustivel';
import { Posto } from './posto';

const rl = readline.createInterface({
   input: process.stdin,
   output: process.stdout
});

function ask(question: string): Promise<string> {
   return new Promise((resolve) => rl.question(question, resolve));
}

function table() {

}

//so para poder usar o await
(async () => {
   const postos: Posto[] = [];

   for (let i = 0; i < 3; i++) {
      const nomePosto = await ask(`Digite o nome do posto ${i + 1}: `);
      const precoGasolina = parseFloat(await ask(`Digite o preço da gasolina do posto ${i + 1}: `));
      const precoEtanol = parseFloat(await ask(`Digite o preço do etanol do posto ${i + 1}: `));


      const gasolina = new Combustivel(TipoCombustivel.Gasolina, precoGasolina);
      const etanol = new Combustivel(TipoCombustivel.Etanol, precoEtanol);

      const novoPosto = new Posto(nomePosto, gasolina, etanol);
      postos.push(novoPosto);
   }

   console.table(postos.map(p => ({
      Nome: p.nomePosto,
      Gasolina: p.gasolina.precoCombustivel,
      Etanol: p.etanol.precoCombustivel,
      Porcentagem:p.sugereCombustivel().valorPorcentagem.toFixed(2), 
      CombustivelSugerido: p.sugereCombustivel().tipoCombustivel

   })));

   rl.close();
})();

