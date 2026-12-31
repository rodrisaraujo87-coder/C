"use strict";
/* ============================================================
   Estrada Morta — interface/interface.js  (Etapa 2 · PixiJS v8)
   Interface continua em HTML/CSS (HUD, menus, joysticks em
   index.html + css/style.css) — ela não muda na migração.
   Este módulo cuida, por enquanto, da barra de carregamento
   do motor Pixi que aparece no menu.
   ============================================================ */
window.EM = window.EM || {};

EM.interface = {
  etapa: 2,
  /* atualiza a barra do menu: pct 0..100 + texto de estado */
  progressoPixi: function (pct, texto) {
    var fill = document.getElementById("pixiLoadFill");
    var txt = document.getElementById("pixiLoadTxt");
    if (fill) fill.style.width = Math.max(0, Math.min(100, pct)) + "%";
    if (txt && texto) txt.textContent = texto;
  },
  estadoPixi: function (texto) {
    var txt = document.getElementById("pixiLoadTxt");
    if (txt) txt.textContent = texto;
  }
};
