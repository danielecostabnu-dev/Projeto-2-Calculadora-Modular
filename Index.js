import { stdin, stdout } from "process";
import { createInterface } from "node:readline/promises";

// 1. Importando as operações da pasta services
import { adicao } from "./services/adicao.js";
import { subtracao } from "./services/subtracao.js";
import { multiplicacao } from "./services/multiplicacao.js";
import { divisao } from "./services/divisao.js";

async function main() {
  const interfaceConsole = createInterface(stdin, stdout);

  try {
    const respostaOperação = await interfaceConsole.question(
      "Digite a operação (+, -, *, /):\n"
    );

    const aString = await interfaceConsole.question("Digite o primeiro número: \n");
    const bString = await interfaceConsole.question("Digite o segundo número: \n");

    // --- DESAFIO 1: Transformação para número ---
    const a = Number(aString);
    const b = Number(bString);

    // Verificação: Caso o usuário não digite um número, joga um erro
    if (isNaN(a) || isNaN(b)) {
      throw new Error("Entrada inválida! Você precisa digitar números reais.");
    }

    let resultado;

    // --- DESAFIO 2: Switch com as operações importadas ---
    switch (respostaOperação) {
      case "+":
        resultado = adicao(a, b);
        break;
      case "-":
        resultado = subtracao(a, b);
        break;
      case "*":
        resultado = multiplicacao(a, b);
        break;
      case "/":
        resultado = divisao(a, b);
        break;
      default:
        throw new Error(`A operação "${respostaOperação}" não é suportada.`);
    }

    console.log(`\n✅ Resposta da operação: ${resultado}`);

  } catch (error) {
    // Exibe o erro de forma clara para o usuário
    console.error(`\n❌ Erro: ${error.message}`);
  } finally {
    // --- BÔNUS: Resolver o problema do console preso ---
    // O finally sempre executa, fechando a interface mesmo se der erro.
    interfaceConsole.close();
  }
}

main();