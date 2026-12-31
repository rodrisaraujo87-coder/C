"use strict";
/* ============================================================
   Estrada Morta — mundo/mundo.js  (esqueleto · Etapa 2)
   Na Etapa 2 este módulo assume o desenho do mundo em Pixi:
   chão em blocos por zona, prédios e objetos como sprites com
   ordenação por profundidade, colisão reaproveitada de game.js
   e desenho só do que está visível (culling).
   Na Etapa 1 ele só registra o módulo — nada muda no jogo.
   ============================================================ */
window.EM = window.EM || {};
EM.mundo = { etapa: 2, ativo: false };
