"use strict";
/* ============================================================
   Estrada Morta — render/camera-iso.js  (Etapa 1 · PixiJS v8)
   Câmera isométrica suave: mesma projeção do jogo atual
   (x-y)*0.5 , (x+y)*0.25 — ver proj()/toScreen() em game.js.
   A câmera persegue o alvo com amortecimento exponencial
   independente de FPS, então não treme nem desliza.
   ============================================================ */
window.EM = window.EM || {};
EM.render = EM.render || {};

EM.render.CameraIso = function () {
  this.x = 0;          /* alvo atual (coordenadas de mundo) */
  this.y = 0;
  this.zoom = 1;
  this.zoomAlvo = 1;
  this.iniciada = false;
};

/* mundo -> isométrico (sem câmera, sem zoom) */
EM.render.CameraIso.prototype.projetar = function (x, y, z) {
  return { x: (x - y) * 0.5, y: (x + y) * 0.25 - (z || 0) };
};

/* persegue (tx,ty) com suavidade; rate maior = chega mais rápido */
EM.render.CameraIso.prototype.seguir = function (tx, ty, dt, rate) {
  if (!this.iniciada) { this.x = tx; this.y = ty; this.iniciada = true; return; }
  var k = 1 - Math.exp(-(rate || 2.2) * Math.max(0, Math.min(dt, 0.1)));
  this.x += (tx - this.x) * k;
  this.y += (ty - this.y) * k;
  this.zoom += (this.zoomAlvo - this.zoom) * k;
};

/* aplica a câmera num container Pixi: centro da tela = alvo
   (ox, oy = tremor/impacto da câmera, em px de tela — Etapa 2) */
EM.render.CameraIso.prototype.aplicar = function (container, largura, altura, ox, oy) {
  var c = this.projetar(this.x, this.y, 0);
  container.scale.set(this.zoom);
  container.position.set(largura / 2 - c.x * this.zoom + (ox || 0),
                         altura / 2 - c.y * this.zoom + (oy || 0));
};
