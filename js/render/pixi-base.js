"use strict";
/* ============================================================
   Estrada Morta — render/pixi-base.js  (Etapa 1 · PixiJS v8)
   BASE da migração Canvas 2D -> PixiJS v8 (WebGL).

   O que esta etapa faz, sem quebrar nada do jogo atual:
   1. Sobe uma aplicação PixiJS v8.24.0 em WebGL ao lado do
      jogo (canvas próprio, atrás do HUD e dos menus).
   2. Carrega as 76 imagens como texturas Pixi, com barra de
      progresso visível no menu.
   3. Monta uma cena isométrica de prova (chão em losangos,
      capela, casa, lápides, árvores, jogador e zumbis com
      ordenação por profundidade) atrás do menu, com a câmera
      isométrica suave seguindo a câmera do jogo.

   Ao começar a jogar, a cena Pixi sai de cena e para de
   renderizar: quem desenha a partida continua sendo o motor
   atual, intacto (funções, controles e salvamento iguais).
   A Etapa 2 troca o desenho do mundo para cá; até lá, isto
   é a base testável do motor novo.

   Se o Pixi não carregar (sem rede) ou não houver WebGL, a
   base se desliga sozinha e o jogo roda como antes.
   ============================================================ */
window.EM = window.EM || {};
EM.render = EM.render || {};

(function () {
  var palco = document.getElementById("pixiStage");
  function desistir(motivo) {
    if (palco) palco.style.display = "none";
    if (EM.interface) EM.interface.estadoPixi(
      "⚙️ v19 · PixiJS indisponível (" + motivo + ") — jogo no motor atual");
  }
  if (!palco) return;
  if (typeof PIXI === "undefined") { desistir("CDN não carregou"); return; }

  var app = new PIXI.Application();
  var camera = new EM.render.CameraIso();
  var mundo = null, pronto = false, visivel = true, fpsT = 0;

  function hash(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }

  /* chão em losangos isométricos (prova da Etapa 1; o chão de
     verdade, em blocos por zona, entra na Etapa 2) */
  function montarChao() {
    var g = new PIXI.Graphics();
    var TW = 128, TH = 64, N = 11;
    for (var gx = -N; gx < N; gx++) {
      for (var gy = -N; gy < N; gy++) {
        var cx = (gx - gy) * TW / 2, cy = (gx + gy) * TH / 2;
        var estrada = Math.abs(gx - gy) <= 0;         /* faixa diagonal */
        var terra = Math.abs(gx + 3) <= 0;
        var h = hash(gx, gy);
        var cor = estrada ? 0x4a4d55 : terra ? 0x6e5136 :
          (h < 0.5 ? 0x55663a : h < 0.8 ? 0x4c5c34 : 0x5f7040);
        g.poly([cx, cy - TH / 2, cx + TW / 2, cy, cx, cy + TH / 2, cx - TW / 2, cy])
         .fill({ color: cor, alpha: 1 })
         .stroke({ color: 0x2e3a22, alpha: 0.35, width: 1 });
      }
    }
    g.zIndex = -100000;
    return g;
  }

  /* sprite ancorado pela base, ordenado pela profundidade (x+y) */
  function porSprite(texturas, nome, x, y, altura) {
    var tex = texturas[nome];
    if (!tex) return;
    var s = new PIXI.Sprite(tex);
    var esc = altura / tex.height;
    s.scale.set(esc);
    s.anchor.set(0.5, 1);
    var p = camera.projetar(x, y, 0);
    s.position.set(p.x, p.y);
    s.zIndex = x + y;
    mundo.addChild(s);
  }

  function montarCena(texturas) {
    mundo = new PIXI.Container();
    mundo.sortableChildren = true;
    mundo.addChild(montarChao());
    /* cemitério + rua de prova, nas coordenadas de mundo do jogo */
    porSprite(texturas, "predios-capela", -420, -260, 340);
    porSprite(texturas, "predios-casa", 520, -420, 320);
    porSprite(texturas, "objetos-lapides", -180, 60, 92);
    porSprite(texturas, "objetos-lapides", 40, -140, 84);
    porSprite(texturas, "objetos-lapides", -360, 180, 98);
    porSprite(texturas, "objetos-lapides", 210, 120, 88);
    porSprite(texturas, "objetos-arvore", -560, 120, 210);
    porSprite(texturas, "objetos-pinheiro", 640, 60, 230);
    porSprite(texturas, "objetos-arvore", 120, -520, 190);
    porSprite(texturas, "objetos-poste", 330, 300, 170);
    porSprite(texturas, "objetos-fogueira", -60, 330, 74);
    porSprite(texturas, "objetos-caixa", 90, 260, 62);
    porSprite(texturas, "personagens-jogador-1", 0, 40, 118);
    porSprite(texturas, "zumbis-comum", 260, -60, 112);
    porSprite(texturas, "zumbis-brutamontes", -300, -40, 150);
    porSprite(texturas, "zumbis-rastejante", 150, 210, 56);
    app.stage.addChild(mundo);
  }

  function estadoDoJogo() {
    return (window.EstradaMorta && EstradaMorta.estado)
      ? EstradaMorta.estado() : "menu";
  }

  function tick(ticker) {
    var dt = Math.min(ticker.deltaMS / 1000, 0.1);
    /* a cena Pixi é o fundo do menu; na partida ela dorme para
       não custar FPS no celular (quem desenha é o motor atual) */
    var noMenu = estadoDoJogo() === "menu";
    if (noMenu !== visivel) {
      visivel = noMenu;
      palco.classList.toggle("oculto", !visivel);
    }
    if (!visivel || !pronto) return;

    /* câmera suave seguindo a câmera panorâmica do menu do jogo,
       trazida para a escala da cena de prova */
    var alvo = { x: 0, y: 0 };
    if (window.EstradaMorta && EstradaMorta.camera) {
      var c = EstradaMorta.camera();
      alvo.x = (c.x - 2400) * 0.16;
      alvo.y = (c.y - 2400) * 0.16;
    }
    camera.zoomAlvo = window.innerWidth < 700 ? 0.82 : 1.05;
    camera.seguir(alvo.x, alvo.y, dt, 2.0);
    camera.aplicar(mundo, app.screen.width, app.screen.height);

    fpsT += dt;
    if (fpsT > 0.5 && EM.interface) {
      fpsT = 0;
      EM.interface.estadoPixi(
        "⚙️ v19 · PixiJS 8.24 · WebGL · câmera isométrica suave · " +
        Math.round(ticker.FPS) + " FPS no menu");
    }
  }

  app.init({
    resizeTo: window,
    backgroundAlpha: 0,
    antialias: true,
    preference: "webgl",
    powerPreference: "high-performance",
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true
  }).then(function () {
    palco.appendChild(app.canvas);
    var nomes = (window.EstradaMorta && EstradaMorta.sprites) || [];
    return EM.render.carregarTexturas(nomes, function (feitas, total) {
      var pct = total ? Math.round(feitas / total * 100) : 100;
      if (EM.interface) EM.interface.progressoPixi(pct,
        "🎨 PixiJS carregando as imagens… " + pct + "% (" + feitas + "/" + total + ")");
    });
  }).then(function (texturas) {
    montarCena(texturas);
    pronto = true;
    if (EM.interface) EM.interface.progressoPixi(100,
      "⚙️ v19 · PixiJS 8.24 · WebGL · câmera isométrica suave");
    ["engineTag", "engineTag2"].forEach(function (id) {
      var t = document.getElementById(id);
      if (t) t.textContent = "⚙️ v19 · PixiJS 8.24 (WebGL) · Etapa 1";
    });
    app.ticker.add(tick);
    /* prova acessível p/ teste: EM.render.base */
    EM.render.base = { app: app, camera: camera, pronto: true,
                       versaoPixi: PIXI.VERSION };
  }).catch(function (e) {
    desistir("sem WebGL");
  });
})();
