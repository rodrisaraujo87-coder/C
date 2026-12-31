"use strict";
/* ============================================================
   Estrada Morta — som/som.js  (esqueleto)
   O som continua 100% WebAudio dentro de game.js (vento,
   grilos, tiros, piano) — ele não depende do motor gráfico
   e não muda na migração. Este módulo só reserva o lugar
   caso o som seja separado do game.js numa etapa futura.
   ============================================================ */
window.EM = window.EM || {};
EM.som = { etapa: 1, ativo: false };
