# Estrada Morta — v21 (recomeço)

Jogo de sobrevivência zumbi isométrico, original, jogável no navegador
(PC e celular). Na v21 o jogo foi **refeito do zero**: motor gráfico novo
(PixiJS v8.24.0 em WebGL), mapa novo e código modular. A versão anterior
(Canvas 2D) ficou para trás porque estava bugada no celular.

## Como é o jogo

Uma cidadezinha em tiles isométricos: ruas, calçadas, grama e 16 casas
exploráveis (casas, mercadinho, clínica, oficina e posto policial).
Ao entrar numa casa o telhado some e as paredes da frente ficam
transparentes. Vasculhe geladeiras, armários e caixas atrás de comida,
água, bandagens, munição e armas (facão, machado e pistola). Cuide de
vida, fome, sede e sono; durma numa cama; feche as portas — zumbis não
abrem portas, mas arrombam. Eles enxergam, ouvem barulho (tiro chama a
rua inteira) e perseguem. Dia e noite se alternam, com lanterna em cone
à noite. Progresso salvo automaticamente no aparelho (chave
`estradaMortaV21`).

## Controles

- **PC:** WASD/setas mover · mouse mirar · clique atacar · E vasculhar/
  porta/dormir · Q trocar de arma · R recarregar · F lanterna ·
  Shift correr · C agachar · I mochila · Z/X/U comer/beber/curar · Esc pausa.
- **Celular:** joystick esquerdo move, joystick direito mira e ataca
  (empurre até o fim), botões de interagir, arma, lanterna e correr.

## Estrutura

- `index.html` + `css/style.css` — telas, HUD e controles.
- `js/render/render.js` — PixiJS/WebGL: câmera isométrica, luz, partículas.
- `js/mundo/mundo.js` — mapa em tiles, casas, móveis/loot, colisão.
- `js/personagem/personagem.js` — movimento, mira, combate, necessidades.
- `js/zumbis/zumbis.js` — IA dos zumbis (visão, audição, perseguição).
- `js/interface/interface.js` — HUD, menus, mochila, teclado/mouse/toque.
- `js/som/som.js` — sons sintetizados (WebAudio).
- `js/main.js` — estado do jogo, dia/noite, salvamento, loop principal.
- `assets/sprites/` — sprites do jogo.

PixiJS v8.24.0 é carregado do CDN jsDelivr com a versão travada; o resto
é arquivo estático, então funciona no GitHub Pages sem build.
