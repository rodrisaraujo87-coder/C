# Estrada Morta — Etapa 1: base segura e medição

Documento de referência criado na branch `etapa1-base-segura`, a partir da
`main` no commit `f9659c61808021da05db6ec6a1858051ea6591c1` (v18).
Objetivo da etapa: congelar o estado atual, medir, registrar os bugs
conhecidos e uma checklist fixa de testes — sem mudar gameplay, visual
nem controles. A única alteração de código é a remoção do carregamento
de `js/sprites-data.js`, que não era usado por nenhum código (ver abaixo).

## Baseline medido (main, v18, f9659c6)

| Arquivo | Bytes | Linhas |
| --- | ---: | ---: |
| `index.html` | 19.506 | 273 |
| `css/style.css` | 31.198 | 459 |
| `js/game.js` | 278.775 | 5.678 |
| `js/sprites-data.js` | 1.854.887 | 79 |
| `README.md` | 2.845 | 58 |
| `assets/` (76 sprites WebP) | 1.388.386 | — |
| **Total do repositório (82 arquivos)** | **3.575.613** | — |

- Sintaxe: `node --check js/game.js` → OK.
- Não há testes automatizados nem `package.json` no repositório.
- O jogo é HTML5 Canvas 2D (iluminação WebGL2 só no PC; no celular a luz
  volta para Canvas), mundo de 5600×5600, 14 zonas.

## Remoção do `js/sprites-data.js` (morto)

Verificação feita antes de remover, em todo o repositório:

- `window.SPRITE_DATA` só aparece dentro do próprio `js/sprites-data.js`.
- A função `spriteSrc()` definida no fim desse arquivo não é chamada em
  nenhum outro lugar (`index.html`, `js/game.js`, `css/style.css`).
- Os sprites são carregados de `assets/sprites/<nome>.webp` direto pelo
  `loadSprites()` em `js/game.js` e pelos `<img>` do `index.html`.

Portanto o arquivo de ~1,85 MB era baixado e interpretado à toa a cada
abertura do jogo. Nesta branch:

- removida a linha `<script src="js/sprites-data.js"></script>` do
  `index.html` (19.506 → 19.463 bytes);
- apagado `js/sprites-data.js`;
- total do repositório: 3.575.613 → 1.720.683 bytes (−52%).

Nenhuma outra mudança de gameplay, visual ou controles.

## Bugs e problemas conhecidos (análise da v18)

1. **Personagem/arma sem direções reais** — o jogador usa sprites
   laterais espelhados (frames 1, 2 e 4 virado, `js/game.js` ~1886); não
   há poses para cima/baixo/diagonais. A arma gira ao redor de uma mão
   fixa do desenho (~2184) e o braço não acompanha a mira: mirando para
   cima/baixo/trás, a arma parece colada na mão.
2. **Zumbis deslizam e empilham** — um sprite por tipo com animação
   procedural (inclinação/achatamento), sem ciclo de pernas.
   `moveToward` (~4689) vai quase em linha reta, sem pathfinding para
   portas/casas/cercas (contorno de só 0,8 s). `separateZombies`
   (~4932) empurra posições sem multiplicar pelo tempo do quadro
   (depende do FPS, gera tremedeira). Ataque corpo a corpo verifica
   distância, mas não linha de visão (pode acertar através de parede
   fina).
3. **Controles do celular misturam mirar e atirar** — joystick direito
   acima de 62% já atira (~5142); zoom do rifle no mesmo gesto acima de
   88%. Sem botão de tiro separado. HUD carregado (joysticks, botões,
   painel da arma, objetivo, minimapa, 4 barras) esconde o cenário.
   No PC, o primeiro tiro espera a animação de mira (85%), sensação de
   atraso no clique.
4. **Desempenho/carregamento** — além do `sprites-data.js` morto, o
   início espera os 76 sprites; cena em Canvas 2D com suavização de
   imagem ligada (~2491) borra a pixel art; iluminação diferente entre
   PC (WebGL2) e celular (Canvas). Custos por quadro: separação de
   zumbis em pares, balas × todos os zumbis, busca de estrutura por
   zumbi, partículas, minimapa, HUD e salvamento síncrono a cada 12 s
   (~5544) — travadinhas mesmo com FPS médio bom.
5. **Código monolítico e save frágil** — quase tudo em `js/game.js`
   (5.678 linhas, variáveis globais), sem testes; CSS com camadas de
   correções redefinindo os mesmos elementos. O salvamento guarda
   caixas/árvores/armas por índice na lista (~1005): mudar a ordem do
   mapa numa atualização pode corromper um save antigo; a versão é
   gravada, mas não há migração ao carregar.

## Checklist fixa de testes

Rodar a mesma lista a cada etapa, no aparelho real, e anotar FPS da tag
na tela + qualquer travada. Comparar sempre com esta baseline.

### Celular (prioridade)

- [ ] Abrir o jogo: menu aparece, barra de arte chega a 76/76, botão
      "Novo jogo" libera.
- [ ] Novo jogo: nasce no cemitério, anda com joystick esquerdo em
      todas as direções, corre empurrando até o fim.
- [ ] Mirar/atirar com joystick direito; trocar de arma; recarregar.
- [ ] Lanterna liga/desliga; noite fecha e continua enxergando.
- [ ] Interagir (caixa/porta), abrir inventário, pausar e voltar.
- [ ] Fechar e reabrir: "Continuar" carrega o save no mesmo lugar.
- [ ] Girar o aparelho (em pé/deitado): HUD não quebra nem cobre tudo.
- [ ] 5 minutos de jogo: anotar FPS médio/mínimo e travadas (horda,
      chuva, muitos zumbis na tela).

### PC

- [ ] Abrir o jogo: menu e carregamento da arte completos.
- [ ] WASD + mouse: andar, mirar, atirar, botão direito (zoom rifle).
- [ ] Teclas 1–7/Q trocam arma; R recarrega; F lanterna; E interage;
      B constrói; I inventário; Esc pausa.
- [ ] Redimensionar a janela: canvas e HUD acompanham sem distorcer.
- [ ] Fechar e reabrir: "Continuar" carrega o save.
- [ ] 5 minutos de jogo: anotar FPS e travadas.

## Próximas etapas (aprovadas em sequência, uma por vez)

2. Controles e HUD do celular (mirar ≠ atirar).
3. Personagem em direções reais com braço/arma articulados.
4. Zumbis: animação, separação por tempo, navegação, ataque com visão.
5. Mundo: escala, profundidade e colisão alinhadas ao desenho.
6. Desempenho e visual (atlas, pixel art nítida, luz consistente).
7. Organização em módulos, testes e migração de save.
8. Equilíbrio e primeiros 10 minutos.
