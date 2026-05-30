// Aqui fica toda a lógica de uma rodada da corrida

const { rolarDado, sortearBloco, esperar } = require("./utils");

// Processa uma rodada inteira e retorna o resultado
async function processarRodada(jogador1, jogador2, pontos, numeroRodada) {
  const bloco = sortearBloco();

  console.log(`\n🏁 --- RODADA ${numeroRodada} --- 🏁`);
  console.log(`Bloco sorteado: ${emojiBloco(bloco)} ${bloco}`);
  await esperar(600);

  let resultado1, resultado2;
  let atributo;

  // Dependendo do bloco, usa um atributo diferente
  if (bloco === "RETA") {
    atributo = "velocidade";
  } else if (bloco === "CURVA") {
    atributo = "manobrabilidade";
  } else {
    // CONFRONTO
    atributo = "poder";
  }

  const dado1 = rolarDado();
  const dado2 = rolarDado();

  resultado1 = dado1 + jogador1[atributo];
  resultado2 = dado2 + jogador2[atributo];

  console.log(
    `\n${jogador1.emoji} ${jogador1.nome}: dado(${dado1}) + ${atributo}(${jogador1[atributo]}) = ${resultado1}`
  );
  console.log(
    `${jogador2.emoji} ${jogador2.nome}: dado(${dado2}) + ${atributo}(${jogador2[atributo]}) = ${resultado2}`
  );

  await esperar(700);

  // Aplica as regras de pontuação conforme o tipo de bloco
  if (bloco === "CONFRONTO") {
    // No confronto, quem PERDE perde um ponto (mas não pode ficar negativo)
    if (resultado1 > resultado2) {
      pontos[jogador2.nome] = Math.max(0, pontos[jogador2.nome] - 1);
      console.log(
        `\n💥 ${jogador1.nome} venceu o confronto! ${jogador2.nome} perdeu 1 ponto!`
      );
    } else if (resultado2 > resultado1) {
      pontos[jogador1.nome] = Math.max(0, pontos[jogador1.nome] - 1);
      console.log(
        `\n💥 ${jogador2.nome} venceu o confronto! ${jogador1.nome} perdeu 1 ponto!`
      );
    } else {
      console.log(`\n🤝 Empate no confronto! Ninguém perde ponto.`);
    }
  } else {
    // Em reta ou curva, quem vence ganha um ponto
    if (resultado1 > resultado2) {
      pontos[jogador1.nome]++;
      console.log(`\n✅ ${jogador1.nome} venceu essa rodada! +1 ponto`);
    } else if (resultado2 > resultado1) {
      pontos[jogador2.nome]++;
      console.log(`\n✅ ${jogador2.nome} venceu essa rodada! +1 ponto`);
    } else {
      console.log(`\n🤝 Empate! Ninguém ganha ponto.`);
    }
  }

  // Mostra o placar atual
  console.log(
    `\n📊 Placar: ${jogador1.emoji} ${jogador1.nome}(${pontos[jogador1.nome]}) x ${jogador2.nome}(${pontos[jogador2.nome]})${jogador2.emoji}`
  );
}

// Retorna um emoji bonitinho pra cada tipo de bloco
function emojiBloco(bloco) {
  const emojis = {
    RETA: "🛣️",
    CURVA: "🌀",
    CONFRONTO: "⚡",
  };
  return emojis[bloco] || "❓";
}

module.exports = { processarRodada };
