# 🏎️ Mario Kart.JS

Simulador de corridas inspirado em Mario Kart, rodando direto no terminal com Node.js!

Projeto desenvolvido como parte da formação Node.js da DIO.

---

## 🎮 Como jogar

```bash
# Clone o repositório e entre na pasta
cd mario-kart-js

# Instale as dependências (não precisa, usa só módulos nativos!)
# Apenas rode:
node src/index.js
```

## 🧑‍🤝‍🧑 Personagens

| Personagem   | ⚡ Velocidade | 🌀 Manobrabilidade | 💪 Poder |
|--------------|-------------|-------------------|---------|
| 🔴 Mario     | 4           | 3                 | 3       |
| 🌸 Peach     | 3           | 4                 | 2       |
| 🦕 Yoshi     | 2           | 4                 | 3       |
| 🐢 Bowser    | 5           | 2                 | 5       |
| 🟢 Luigi     | 3           | 4                 | 4       |
| 🦍 Donkey Kong | 2         | 2                 | 5       |

## 🏁 Regras

A corrida tem **5 rodadas**. A cada rodada, um bloco de pista é sorteado:

- **🛣️ RETA** → rola dado + velocidade → quem tiver maior resultado ganha 1 ponto
- **🌀 CURVA** → rola dado + manobrabilidade → quem tiver maior resultado ganha 1 ponto
- **⚡ CONFRONTO** → rola dado + poder → quem **perder** perde 1 ponto (mínimo 0)

Quem tiver mais pontos ao final vence!

## 📁 Estrutura

```
mario-kart-js/
├── src/
│   ├── index.js         # Arquivo principal, fluxo do jogo
│   ├── personagens.js   # Dados dos personagens
│   ├── corrida.js       # Lógica de cada rodada
│   └── utils.js         # Funções auxiliares (dado, sorteio, espera)
├── package.json
└── README.md
```
