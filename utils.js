// Funções auxiliares que uso em vários lugares do jogo

// Rola um dado de N lados (padrão 6)
function rolarDado(lados = 6) {
  return Math.floor(Math.random() * lados) + 1;
}

// Sorteia um elemento aleatório de um array
function sortearAleatorio(array) {
  const indice = Math.floor(Math.random() * array.length);
  return array[indice];
}

// Pausa a execução por X milissegundos (útil pra dar aquela sensação de "corrida acontecendo")
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Tipos de bloco que podem aparecer na pista
const TIPOS_BLOCO = ["RETA", "CURVA", "CONFRONTO"];

// Sorteia o tipo de bloco da rodada
function sortearBloco() {
  return sortearAleatorio(TIPOS_BLOCO);
}

module.exports = { rolarDado, sortearAleatorio, esperar, sortearBloco, TIPOS_BLOCO };
