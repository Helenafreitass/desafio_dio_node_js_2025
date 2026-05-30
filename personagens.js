// Aqui ficam os personagens disponíveis no jogo
// Cada um tem 3 atributos: velocidade, manobrabilidade e poder
// Baseado no README do projeto da DIO

const personagens = [
  {
    nome: "Mario",
    emoji: "🔴",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
  },
  {
    nome: "Peach",
    emoji: "🌸",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
  },
  {
    nome: "Yoshi",
    emoji: "🦕",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
  },
  {
    nome: "Bowser",
    emoji: "🐢",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
  },
  {
    nome: "Luigi",
    emoji: "🟢",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
  },
  {
    nome: "Donkey Kong",
    emoji: "🦍",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
  },
];

module.exports = personagens;
