# Estrada Morta

Jogo de sobrevivência zumbi em mundo aberto, isométrico, jogável no navegador
(PC e celular). Obra original: cidade aberta com 14 zonas, 7 armas, 6 tipos de
zumbi + horda noturna e chefão, construção de base, fabricação, NPCs com
missões, carro e moto dirigíveis, ciclo dia/noite, chuva e neblina.

## Como jogar

Abra o `index.html` no navegador — não precisa instalar nada nem de servidor.
Para publicar (GitHub Pages): *Settings → Pages → Deploy from a branch* e
escolha a branch principal; o jogo roda direto da raiz do repositório.

O progresso salva sozinho no navegador (`localStorage`, chave
`estradaMortaSaveV3`) — o mesmo salvamento da versão jogável no chat.

## Controles

- **PC:** WASD/setas mover · mouse mirar · clique atacar · botão direito mira
  com zoom · 1–7/Q trocar de arma · E interagir · R recarregar · F lanterna ·
  B construir · Shift correr · C agachar · I inventário · Esc pausa.
- **Celular:** joystick esquerdo move; o direito mira (empurre um pouco) e
  atira (empurre até o fim). Botões na tela para interagir, trocar de arma,
  recarregar e lanterna; o resto fica no menu de ações.

A arma só atira depois de levantada na mira — mirar antes de atirar.

## Motor Estrada 2

- **Iluminação dinâmica em WebGL2:** um shader de tela cheia calcula a
  escuridão do ciclo dia/noite furada por até 28 luzes pontuais e 6 cones
  (lanterna, farol, fogueiras, postes, janelas, clarão do tiro), com calor
  laranja nas luzes quentes. Sem WebGL2, cai automaticamente para a camada
  de luz em Canvas2D.
- **Cena em Canvas2D otimizada:** chão pré-renderizado em blocos, desenho só
  do que está visível (culling + grade espacial), sprites pré-decodificados e
  reduzidos uma única vez, pooling de balas/partículas, IA só dos zumbis
  próximos, delta time com subpassos e qualidade Baixo/Médio/Alto com
  redução automática se o FPS cair.
- **Personagem segurando a arma:** os braços do sprite são apagados no
  carregamento e desenhados com IK de dois ossos (ombro–cotovelo–punho),
  com manga, ombreira e dedos enrolados na empunhadura de cada arma —
  pistola com as duas mãos ao mirar, armas longas com a segunda mão no
  guarda-mão, arco com corda e flecha, machado/facão pelo cabo.

## Estrutura

```
index.html        página do jogo (HUD, menus)
css/style.css     interface e controles de toque
js/game.js        motor, mundo, IA, som (WebAudio) e salvamento
assets/sprites/   arte do jogo (WebP transparente)
```

Sem dependências de build: HTML, CSS e JavaScript puros. A única rede usada
é a fonte do Google Fonts (opcional — sem ela, usa a fonte do sistema).
