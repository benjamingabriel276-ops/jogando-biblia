# 🎮 Curso: Criando Meu Primeiro Jogo Bíblico com JavaScript e Phaser

Este curso é focado em ensinar **Lógica de Programação** utilizando o motor de jogos Phaser como ferramenta visual.

## 🚀 Jornada de Aprendizado

| Aula | Conceito de Programação | Objetivo no Jogo |
| :--- | :--- | :--- |
| **1** | Variáveis e Constantes | Criar o personagem e definir nomes e pontos. |
| **2** | Operadores e Coordenadas | Mover o personagem alterando X e Y. |
| **3** | Objetos e Configurações | Criar as animações (frames) do personagem. |
| **4** | Expressões Matemáticas | Sistema de pontuação ao coletar itens. |
| **5** | Funções e Parâmetros | Organizar o código para criar itens aleatórios. |
| **6** | Estruturas Condicionais | Sistema de vida, dano e invencibilidade. |
| **7** | Estruturas de Repetição (Loops) | Criar vários inimigos e obstáculos de uma vez. |
| **8** | Organização e Estados (Cenas) | Finalizar o jogo com Menu, Jogo e Vitória. |

## 🛠️ Como executar e organizar

Abra `index.html` por um servidor local ou acesse o site publicado no GitHub Pages.
O jogo usa módulos JavaScript nativos do navegador, sem etapa de build.

O objetivo da fase é derrotar todos os romanos e chegar à cruz. As moedas continuam disponíveis para compras, mas não são necessárias para concluir a fase.

```text
main.js                 Entrada do jogo
src/
  main.js               Inicializa o Phaser
  config/gameConfig.js  Configuração global e registro das cenas
  constants/frames.js   Índices das animações e sprites
  scenes/HubScene.js    Aldeia e loja
  scenes/GameScene.js   Fase, controles e regras do jogo
  scenes/WinScene.js    Tela de vitória
assets/                 Imagens e sprites
```

Em dispositivos com tela sensível ao toque, os controles na tela aparecem automaticamente durante a fase.

---

## 📖 Versículo do Curso

> "Seja forte e corajoso. Não tenha medo nem desanime, pois o Senhor, seu Deus, estará com você por onde você andar." — **Josué 1:9**
