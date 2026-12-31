"use strict";
/* ============================================================
   Estrada Morta — render/pixi-base.js  (Etapa 2 · PixiJS v8)
   Sobe o PixiJS v8.24.0 em WebGL, carrega as 76 imagens como
   texturas com barra de progresso no menu e entrega o desenho
   do MUNDO ao módulo js/mundo/mundo.js (chão em blocos,
   prédios e objetos com ordenação por profundidade e culling).

   O canvas Pixi fica ABAIXO do canvas do jogo: o mundo é
   desenhado pelo Pixi e personagens, zumbis, itens, luz e
   clima continuam no Canvas por cima (Etapas 3-5). O desenho
   do mundo é chamado de dentro do loop do jogo, no mesmo
   quadro e com a mesma câmera — nada atrasa um quadro.

   Enquanto as texturas carregam (ou se faltar rede/WebGL, ou o
   contexto WebGL cair), quem desenha tudo é o motor atual,
   intacto: funções, controles e salvamento iguais.
   ============================================================ */
window.EM = window.EM || {};
EM.render = EM.render || {};

(function () {
  var palco = document.getElementById("pixiStage");

  function etiquetas(texto) {
    ["engineTag", "engineTag2"].forEach(function (id) {
      var t = document.getElementById(id);
      if (t) t.textContent = texto;
    });
  }
  function desistir(motivo) {
    if (EM.mundo && EM.mundo.desligar) EM.mundo.desligar();
    if (palco) palco.style.display = "none";
    etiquetas("⚙️ v20 · PixiJS indisponível (" + motivo + ") — jogo no motor atual");
    if (EM.interface) EM.interface.estadoPixi(
      "⚙️ v20 · PixiJS indisponível (" + motivo + ") — jogo no motor atual");
  }
  if (!palco) return;
  if (typeof PIXI === "undefined") { desistir("CDN não carregou"); return; }

  var app = new PIXI.Application();

  app.init({
    resizeTo: window,
    background: 0x2f3d26,          /* mesma cor de fundo do chão atual */
    backgroundAlpha: 1,
    antialias: false,              /* sprites com alpha; MSAA pesa no celular */
    preference: "webgl",
    powerPreference: "high-performance",
    resolution: Math.min(window.devicePixelRatio || 1, 1.5),
    autoDensity: true
  }).then(function () {
    palco.appendChild(app.canvas);
    app.ticker.stop();             /* quem chama o desenho é o loop do jogo */
    app.canvas.addEventListener("webglcontextlost", function (ev) {
      ev.preventDefault();
      desistir("contexto WebGL caiu");
    });
    var nomes = (window.EstradaMorta && EstradaMorta.sprites) || [];
    return EM.render.carregarTexturas(nomes, function (feitas, total) {
      var pct = total ? Math.round(feitas / total * 100) : 100;
      if (EM.interface) EM.interface.progressoPixi(pct,
        "🎨 PixiJS carregando as imagens… " + pct + "% (" + feitas + "/" + total + ")");
    });
  }).then(function (texturas) {
    EM.mundo.iniciar(app, texturas);
    if (EM.interface) EM.interface.progressoPixi(100,
      "⚙️ v20 · PixiJS 8.24 · WebGL · mundo (chão, prédios e objetos) no Pixi");
    etiquetas("⚙️ v20 · PixiJS 8.24 (WebGL) · Etapa 2 — mundo no Pixi");
    /* prova acessível p/ teste: EM.render.base */
    EM.render.base = { app: app, pronto: true, versaoPixi: PIXI.VERSION };
  }).catch(function () {
    desistir("sem WebGL");
  });
})();
