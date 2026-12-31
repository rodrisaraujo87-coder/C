"use strict";
/* ============================================================
   Estrada Morta — render/carregamento.js  (Etapa 1 · PixiJS v8)
   Carrega as imagens do jogo como texturas Pixi (Assets),
   uma a uma, avisando o progresso para a barra da interface.
   Imagem que falhar não trava nada: conta no progresso e
   fica de fora do mapa de texturas.
   ============================================================ */
window.EM = window.EM || {};
EM.render = EM.render || {};

/* nomes: ["pisos-grama", ...]  ->  Promise<{ nome: Texture }>
   aoProgresso(feitas, total) é chamado a cada imagem.        */
EM.render.carregarTexturas = function (nomes, aoProgresso) {
  var texturas = {}, feitas = 0, total = nomes.length;
  if (aoProgresso) aoProgresso(0, total);
  var tarefas = nomes.map(function (nome) {
    return PIXI.Assets.load("assets/sprites/" + nome + ".webp")
      .then(function (tex) { if (tex) texturas[nome] = tex; })
      .catch(function () { /* arte faltando não quebra a base */ })
      .then(function () {
        feitas++;
        if (aoProgresso) aoProgresso(feitas, total);
      });
  });
  return Promise.all(tarefas).then(function () { return texturas; });
};
