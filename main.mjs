import { Posto } from "./posto.mjs";

document.addEventListener("DOMContentLoaded", () => {
   setTimeout(1000);

  const postos = [];

  for (let i = 0; i < 3; i++) {
    const nomePosto = window.prompt(`Digite o nome do posto ${i + 1}`);
    const valorGasolina = parseFloat(window.prompt(`Digite o valor da Gasolina do posto ${i + 1} (ex: 5.99)`));
    const valorEtanol = parseFloat(window.prompt(`Digite o valor do Etanol do posto ${i + 1} (ex: 4.56)`));

    const dadoPosto = {
      nome: nomePosto,
      gasolina: { tipo: "GASOLINA", preco: valorGasolina },
      etanol: { tipo: "ETANOL", preco: valorEtanol },
    };

    const novoPosto = new Posto(dadoPosto.nome, dadoPosto.gasolina, dadoPosto.etanol);
    postos.push(novoPosto);
  }

  const tabelaPostos = document.getElementById("dados-tabela");
  tabelaPostos.innerHTML = "";

  postos.forEach((posto) => {
    tabelaPostos.innerHTML += `
      <tr>
        <td>${posto.nome}</td>
        <td>R$: ${posto.gasolina.preco}</td>
        <td>R$: ${posto.etanol.preco}</td>
        <td>${posto.sugereCombustivel().porcentagem}%</td>
        <td>${posto.sugereCombustivel().tipoCombustivel}</td>
      </tr>
    `;
  });
});
