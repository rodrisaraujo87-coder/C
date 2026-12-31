# Estrada Morta — Etapa 2: controles e HUD do celular

Branch `etapa2-controles-hud`, a partir da `main` no commit
`46a03adacd7e46515e98563cab8e50bddd1bade9` (Etapa 1 mergeada).
Escopo: só controles touch e HUD mobile. Sem mudança de gameplay,
balanceamento, visual do mundo ou controles de PC (mouse/teclado).

## O que mudou

- **Mirar e atirar separados**: o joystick direito agora só mira
  (zona morta de 0,20; empurrar até o fim não atira mais).
- **Botão de tiro novo**: botão vermelho grande "ATIRAR" ao lado do
  joystick direito, sem cobri-lo. Multi-touch de verdade (cada
  controle tem seu `pointerId`): dá para andar + mirar + atirar ao
  mesmo tempo. Segurar repete o tiro na cadência da arma
  (`fireWeapon` respeita `shotCd`); corpo a corpo também sai por ele.
- **Botão MIRA (liga/desliga)**: ativa o `aiming`/zoom atual sem
  depender do joystick — zoom forte no rifle (com laser), mira fina
  nas outras armas, igual ao botão direito do mouse no PC.
- **HUD mobile reorganizado** (retrato e paisagem): objetivo, vitais,
  minimapa, painel da arma, botões de ação e menu "mais ações" em
  grade de 2 colunas, sem sobreposição óbvia; alvos de toque de
  ~44px (botões de ação, itens, ícones do topo); tiro 78px e mira
  54px no retrato. Botões de tiro/mira só aparecem no touch jogando
  e somem no modo construir.
- **Textos de ajuda atualizados**: menu de controles, aviso ao
  começar, tutorial e prompt embutido descrevem o controle novo.
- **Estados seguros** (`resetTouchControls`/`clearTouchFire`):
  soltar o botão, cancelar o toque, trocar de arma, pausar, abrir
  inventário/fabricação/diálogo/prompt, entrar no modo construir,
  morrer/fugir, começar jogo novo, perder foco ou esconder a aba
  soltam o gatilho (e o zoom, onde faz sentido) — nada de tiro preso.

## Verificações feitas (sem aparelho)

- `node --check js/game.js` → OK.
- Todo id referenciado no JS existe no HTML (incl. `tFire`/`tAim`).
- `firingInput` não depende mais de `stickR.mag` (grep: zero usos
  dos limiares antigos 0,62/0,88).
- Revisão manual das medidas do CSS em retrato (390×844) e paisagem
  (740×360): clusters de botões, joysticks, painel da arma, objetivo,
  minimapa, toast e barra do chefão sem se cobrir.

## Checklist de teste no aparelho (Rodrigo)

1. Andar com o esquerdo, mirar com o direito e **segurar o botão
   vermelho**: atira andando e mirando ao mesmo tempo; soltar para.
2. Empurrar o joystick direito até o fim **sem** apertar o botão:
   não pode atirar.
3. Pistola segurando o botão: repete na cadência. Machado/facão:
   golpeia segurando. Submetralhadora: rajada contínua.
4. Rifle + botão **MIRA**: zoom entra (e o laser aparece); apertar
   de novo sai. Testar MIRA também com a pistola.
5. Segurando o tiro, pausar / abrir inventário / trocar de arma:
   ao voltar, não pode estar atirando sozinho.
6. Girar o aparelho (em pé/deitado): nada cobre os joysticks nem o
   botão de tiro; objetivo, minimapa e painel da arma legíveis.
7. Modo construir: botões de tiro/mira somem; mirar a peça com o
   joystick direito e confirmar no ✓ continua funcionando.
