/* Estrada Morta v21 — renderização PixiJS v8 (WebGL).
   Câmera isométrica suave, camadas com profundidade, luz do dia/noite,
   cone da lanterna, partículas e textos flutuantes. */
(function () {
  "use strict";
  window.EM = window.EM || {};
  var TW = 96, TH = 48; /* tile isométrico 2:1 */
  var TEXTURES = {
    jogador1: "assets/sprites/personagens-jogador-1.webp",
    jogador2: "assets/sprites/personagens-jogador-2.webp",
    jogador3: "assets/sprites/personagens-jogador-3.webp",
    jogador4: "assets/sprites/personagens-jogador-4.webp",
    zumbi: "assets/sprites/zumbis-comum.webp",
    corredor: "assets/sprites/zumbis-corredor.webp",
    brutamontes: "assets/sprites/zumbis-brutamontes.webp",
    arvore: "assets/sprites/objetos-arvore.webp",
    pinheiro: "assets/sprites/objetos-pinheiro.webp",
    mato: "assets/sprites/objetos-mato.webp",
    carro: "assets/sprites/objetos-carro.webp",
    poste: "assets/sprites/objetos-poste.webp",
    caixa: "assets/sprites/objetos-caixa.webp",
    tambor: "assets/sprites/objetos-tambor.webp",
    bau: "assets/sprites/objetos-bau.webp",
    facao: "assets/sprites/itens-facao.webp",
    machado: "assets/sprites/itens-machado.webp",
    pistola: "assets/sprites/itens-pistola.webp"
  };
  var R = {
    app: null, tex: {}, world: null, fx: null, dark: null, cone: null, glow: null,
    camX: 0, camY: 0, zoom: 1, shake: 0, ready: false, particles: [], floaters: [], tracers: []
  };
  function iso(x, y) { return { x: (x - y) * TW / 2, y: (x + y) * TH / 2 }; }
  /* vetor da tela -> vetor do mundo (tiles) */
  function screenVecToWorld(sx, sy) {
    return { x: sx / TW + sy / TH, y: sy / TH - sx / TW };
  }
  function radialTexture(inner, outer) {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(128, 128, 8, 128, 128, 128);
    grad.addColorStop(0, inner); grad.addColorStop(1, outer);
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    return PIXI.Texture.from(c);
  }
  function dotTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 32;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(16, 16, 2, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 32, 32);
    return PIXI.Texture.from(c);
  }
  function init(onProgress) {
    if (typeof PIXI === "undefined") return Promise.reject(new Error("PixiJS não carregou"));
    var app = new PIXI.Application();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    return app.init({
      resizeTo: window, background: 0x2c3a26, antialias: true,
      resolution: dpr, autoDensity: true, preference: "webgl", powerPreference: "high-performance"
    }).then(function () {
      R.app = app;
      document.getElementById("stage").appendChild(app.canvas);
      R.world = new PIXI.Container(); R.world.sortableChildren = true;
      R.fx = new PIXI.Container(); R.fx.sortableChildren = true;
      app.stage.addChild(R.world); app.stage.addChild(R.fx);
      /* escuridão da noite (tela) + cone da lanterna por cima */
      R.dark = new PIXI.Graphics(); R.dark.eventMode = "none";
      app.stage.addChild(R.dark);
      R.cone = new PIXI.Graphics(); R.cone.blendMode = "add"; R.cone.eventMode = "none";
      app.stage.addChild(R.cone);
      R.glowTex = radialTexture("rgba(255,214,150,0.85)", "rgba(255,214,150,0)");
      R.dotTex = dotTexture();
      R.glow = new PIXI.Sprite(R.glowTex);
      R.glow.anchor.set(0.5); R.glow.blendMode = "add"; R.glow.eventMode = "none";
      app.stage.addChild(R.glow);
      resize();
      window.addEventListener("resize", resize);
      var keys = Object.keys(TEXTURES), urls = keys.map(function (k) { return TEXTURES[k]; });
      return PIXI.Assets.load(urls, function (p) { if (onProgress) onProgress(p); })
        .then(function (loaded) {
          keys.forEach(function (k, i) { R.tex[k] = loaded[urls[i]]; });
          R.ready = true;
        });
    });
  }
  function resize() {
    if (!R.app) return;
    var w = window.innerWidth, h = window.innerHeight;
    R.zoom = w < 640 ? Math.max(0.56, Math.min(0.78, w / 620))
                     : Math.max(0.8, Math.min(1.12, Math.min(w / 1280, h / 820)));
    if (R.dark) {
      R.dark.clear(); R.dark.rect(0, 0, w, h).fill({ color: 0x060a1c, alpha: 1 });
    }
  }
  function setResolution(r) {
    if (!R.app) return;
    try { R.app.renderer.resolution = r; R.app.resize(); } catch (e) { /* mantém */ }
  }
  /* câmera segue o jogador com suavidade; devolve posição de tela do jogador */
  function updateCamera(px, py, dt, snap) {
    var target = iso(px, py);
    if (snap) { R.camX = target.x; R.camY = target.y; }
    var k = Math.min(1, dt * 7);
    R.camX += (target.x - R.camX) * k;
    R.camY += (target.y - R.camY) * k;
    var w = window.innerWidth, h = window.innerHeight;
    var shX = 0, shY = 0;
    if (R.shake > 0.01) {
      shX = (Math.random() * 2 - 1) * R.shake; shY = (Math.random() * 2 - 1) * R.shake;
      R.shake *= Math.pow(0.0018, dt); if (R.shake < 0.05) R.shake = 0;
    }
    R.world.scale.set(R.zoom);
    R.world.position.set(w / 2 - R.camX * R.zoom + shX, h * 0.52 - R.camY * R.zoom + shY);
    R.fx.scale.set(R.zoom); R.fx.position.copyFrom(R.world.position);
    return {
      x: w / 2 + (target.x - R.camX) * R.zoom + shX,
      y: h * 0.52 + (target.y - R.camY) * R.zoom + shY
    };
  }
  function worldToScreen(x, y) {
    var p = iso(x, y);
    return {
      x: window.innerWidth / 2 + (p.x - R.camX) * R.zoom,
      y: window.innerHeight * 0.52 + (p.y - R.camY) * R.zoom
    };
  }
  /* luz: alpha da escuridão + cone da lanterna + brilho ao redor do jogador */
  function updateLight(darkAlpha, playerScreen, aimAngle, flashlightOn) {
    if (!R.dark) return;
    R.dark.alpha = darkAlpha;
    R.cone.clear();
    var showCone = flashlightOn && darkAlpha > 0.04;
    if (showCone) {
      var len = 340 * R.zoom + 120, spread = 0.46;
      var a1 = aimAngle - spread, a2 = aimAngle + spread;
      R.cone.moveTo(playerScreen.x, playerScreen.y - 34 * R.zoom)
        .lineTo(playerScreen.x + Math.cos(a1) * len, playerScreen.y - 34 * R.zoom + Math.sin(a1) * len)
        .lineTo(playerScreen.x + Math.cos(a2) * len, playerScreen.y - 34 * R.zoom + Math.sin(a2) * len)
        .closePath().fill({ color: 0xffc978, alpha: 0.30 * Math.min(1, darkAlpha * 1.8) });
    }
    R.glow.position.set(playerScreen.x, playerScreen.y - 30 * R.zoom);
    var gs = (flashlightOn ? 330 : 190) * R.zoom;
    R.glow.width = gs; R.glow.height = gs;
    R.glow.alpha = darkAlpha * (flashlightOn ? 0.5 : 0.3);
  }
  /* sprite ancorado nos pés, altura alvo em px do mundo */
  function makeSprite(key, heightPx) {
    var s = new PIXI.Sprite(R.tex[key]);
    var sc = heightPx / s.texture.height;
    s.scale.set(sc); s.anchor.set(0.5, 0.94);
    return s;
  }
  function shadow(w) {
    var g = new PIXI.Graphics();
    g.ellipse(0, 0, w, w * 0.36).fill({ color: 0x000000, alpha: 0.30 });
    return g;
  }
  /* caixa isométrica (móvel/bloco): largura/profundidade em tiles, altura em px.
     Origem no canto norte (x,y) do bloco. Cores: topo, sul, leste. */
  function box(wTiles, dTiles, height, colors) {
    var g = new PIXI.Graphics();
    var a = iso(0, 0), b = iso(wTiles, 0), c = iso(wTiles, dTiles), d = iso(0, dTiles);
    var H = height;
    g.poly([d.x, d.y - H, c.x, c.y - H, c.x, c.y, d.x, d.y]).fill(colors.south);
    g.poly([b.x, b.y - H, c.x, c.y - H, c.x, c.y, b.x, b.y]).fill(colors.east);
    g.poly([a.x, a.y - H, b.x, b.y - H, c.x, c.y - H, d.x, d.y - H]).fill(colors.top);
    g.poly([a.x, a.y - H, b.x, b.y - H, c.x, c.y - H, d.x, d.y - H])
      .stroke({ width: 1.4, color: 0x000000, alpha: 0.22 });
    return g;
  }
  function diamond(g, x, y, color, alpha) {
    var a = iso(x, y), b = iso(x + 1, y), c = iso(x + 1, y + 1), d = iso(x, y + 1);
    g.poly([a.x, a.y, b.x, b.y, c.x, c.y, d.x, d.y]).fill({ color: color, alpha: alpha == null ? 1 : alpha });
  }
  /* partículas simples com pool */
  function burst(x, y, opts) {
    opts = opts || {};
    var n = opts.n || 8, p = iso(x, y);
    for (var i = 0; i < n; i++) {
      var s = null;
      for (var j = 0; j < R.particles.length; j++) {
        if (!R.particles[j].active) { s = R.particles[j]; break; }
      }
      if (!s) {
        if (R.particles.length > 220) return;
        s = { spr: new PIXI.Sprite(R.dotTex), active: false, vx: 0, vy: 0, life: 0, maxLife: 1, grav: 0 };
        s.spr.anchor.set(0.5); R.fx.addChild(s.spr); R.particles.push(s);
      }
      var ang = Math.random() * Math.PI * 2, sp = (opts.speed || 60) * (0.35 + Math.random() * 0.85);
      s.active = true; s.spr.visible = true;
      s.spr.tint = opts.color || 0xffffff;
      var size = (opts.size || 9) * (0.6 + Math.random() * 0.8);
      s.spr.width = size; s.spr.height = size;
      s.spr.position.set(p.x + (Math.random() * 14 - 7), p.y - (opts.h || 34) + (Math.random() * 12 - 6));
      s.spr.alpha = opts.alpha || 0.9;
      s.vx = Math.cos(ang) * sp; s.vy = Math.sin(ang) * sp * 0.55 - (opts.up || 26);
      s.grav = opts.grav == null ? 150 : opts.grav;
      s.maxLife = s.life = (opts.life || 0.55) * (0.7 + Math.random() * 0.6);
      s.spr.zIndex = 90000;
    }
  }
  function floater(x, y, text, color) {
    var p = iso(x, y);
    var t = new PIXI.Text({
      text: text,
      style: { fontFamily: "system-ui, sans-serif", fontSize: 17, fontWeight: "800",
               fill: color || 0xffd98f, stroke: { color: 0x140f08, width: 4 } }
    });
    t.anchor.set(0.5); t.position.set(p.x, p.y - 96); t.zIndex = 91000;
    R.fx.addChild(t);
    R.floaters.push({ t: t, life: 0.95 });
  }
  function tracer(x1, y1, x2, y2) {
    var a = iso(x1, y1), b = iso(x2, y2);
    var g = new PIXI.Graphics();
    g.moveTo(a.x, a.y - 52).lineTo(b.x, b.y - 46)
      .stroke({ width: 2.4, color: 0xffe2a0, alpha: 0.95 });
    g.zIndex = 92000; R.fx.addChild(g);
    R.tracers.push({ g: g, life: 0.09 });
  }
  function updateFx(dt) {
    var i, s;
    for (i = 0; i < R.particles.length; i++) {
      s = R.particles[i]; if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) { s.active = false; s.spr.visible = false; continue; }
      s.vy += s.grav * dt;
      s.spr.x += s.vx * dt; s.spr.y += s.vy * dt;
      s.spr.alpha = Math.min(0.95, s.life / s.maxLife + 0.15);
    }
    for (i = R.floaters.length - 1; i >= 0; i--) {
      var f = R.floaters[i]; f.life -= dt; f.t.y -= 42 * dt;
      f.t.alpha = Math.min(1, f.life * 2.2);
      if (f.life <= 0) { R.fx.removeChild(f.t); f.t.destroy(); R.floaters.splice(i, 1); }
    }
    for (i = R.tracers.length - 1; i >= 0; i--) {
      var tr = R.tracers[i]; tr.life -= dt;
      tr.g.alpha = Math.max(0, tr.life / 0.09);
      if (tr.life <= 0) { R.fx.removeChild(tr.g); tr.g.destroy(); R.tracers.splice(i, 1); }
    }
  }
  EM.Render = {
    TW: TW, TH: TH, R: R, iso: iso, screenVecToWorld: screenVecToWorld,
    init: init, resize: resize, setResolution: setResolution,
    updateCamera: updateCamera, worldToScreen: worldToScreen, updateLight: updateLight,
    makeSprite: makeSprite, shadow: shadow, box: box, diamond: diamond,
    burst: burst, floater: floater, tracer: tracer, updateFx: updateFx,
    shake: function (amt) { R.shake = Math.max(R.shake, amt); }
  };
})();
