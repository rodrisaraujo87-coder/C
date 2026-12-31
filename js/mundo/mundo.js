"use strict";
/* ============================================================
   Estrada Morta — mundo/mundo.js  (Etapa 2 · PixiJS v8)
   O MUNDO passa a ser desenhado pelo PixiJS (WebGL):
   - chão em blocos (tiles isométricos por zona, reaproveitando
     tileKind/floorSprite da lógica atual) + pontes;
   - prédios exploráveis, capela, casas e todos os objetos
     estáticos (árvores, lápides, cercas, postes, carros
     parados, móveis, placas...) como sprites/Graphics Pixi;
   - objetos dinâmicos do mundo: caixas, nós de recurso,
     tambores, construções do jogador, moto, carro e
     armadilhas.
   Ordenação por profundidade com zIndex = (x+y)*10 + prioridade
   (a mesma chave do desenho Canvas), culling pelo que está na
   tela e fade dos objetos altos quando o jogador está atrás —
   igual ao comportamento atual.

   Personagens, zumbis, itens com brilho, projéteis, partículas,
   luz e clima continuam no Canvas por cima (Etapas 3-5).
   Colisão, missões, salvamento e controles não mudam: este
   módulo só lê o estado pela ponte window.EstradaMorta.

   O desenho é chamado de dentro do loop do jogo (render em
   game.js), no mesmo quadro e com a mesma câmera/tremor, para
   o mundo Pixi nunca atrasar um quadro atrás dos personagens.
   Se o Pixi não estiver ativo, game.js desenha tudo no Canvas
   como antes (fallback sem rede/WebGL).
   ============================================================ */
window.EM = window.EM || {};

EM.mundo = (function () {
  var app = null, tex = null, dados = null, util = null;
  var raiz = null;        /* container do mundo (escala = zoom) */
  var chao = null;        /* tiles + pontes */
  var objetos = null;     /* prédios e objetos, y-sort por zIndex */
  var camera = null;      /* CameraIso (projeção) */
  var ativo = false, ultimoRes = 0;

  var tiles = {};         /* "tx,ty" -> sprite do bloco de chão */
  var faixaTiles = "";    /* última faixa de tiles montada */
  var pontes = [];
  var vistasEstaticas = new Map();  /* objeto -> vista */
  var vistasDinamicas = new Map();
  var refEstaticos = null;
  var carimbo = 0;
  var texBrilho = null;   /* brilho radial p/ caixas raras */

  var FLOOR_FY = { "pisos-faixa-pedestre": 0.486, "pisos-ponte": 0.426,
                   "pisos-terra": 0.424 };
  /* variantes de cor do Canvas (filtros) aproximadas por tinta;
     o atlas da Etapa 6 pode assar as variantes de verdade */
  var TINTA = { gray: 0xa9a49b, dark: 0x9a9a9a, cem: 0xc9cec4,
                hay: 0xecc97c, hue1: 0xcfe0d2, hue2: 0xe2d2e8,
                warm: 0xffe3ba };
  var DPR_QUALIDADE = { baixo: [1, 900000], medio: [1.15, 1100000],
                        alto: [1.5, 2000000] };

  function proj(x, y, z) {
    return { x: (x - y) * 0.5, y: (x + y) * 0.25 - (z || 0) };
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* ---------- peças reutilizáveis ---------- */

  /* sprite ancorado pelo centro horizontal e pela base (como o
     drawSpr do Canvas); largura OU altura em unidades de mundo */
  function sprite(nome, largura, altura, flip, tinta) {
    var t = tex[nome];
    if (!t) return null;
    var s = new PIXI.Sprite(t);
    var esc = largura != null ? largura / t.width : altura / t.height;
    s.scale.set(flip ? -esc : esc, esc);
    s.anchor.set(0.5, 1);
    if (tinta) s.tint = tinta;
    s.userData = { esc: esc, nome: nome };
    return s;
  }
  function redimensionar(s, largura, altura, flip) {
    if (!s) return;
    var t = tex[s.userData.nome];
    var esc = largura != null ? largura / t.width : altura / t.height;
    s.scale.set(flip ? -esc : esc, esc);
    s.userData.esc = esc;
  }

  /* elipse de sombra unitária, escalada (sem redesenhar) */
  function sombraElipse(rx, ry, alpha) {
    var g = new PIXI.Graphics();
    g.ellipse(0, 0, 1, 1).fill({ color: 0x080a12, alpha: 1 });
    g.scale.set(rx, ry);
    g.alpha = alpha;
    g.zIndex = -2;
    return g;
  }

  /* sombra projetada no chão (polígono isométrico), igual ao
     groundShadow do Canvas; redesenhada quando o sol anda */
  /* origem = posição isométrica do container da vista */
  function desenharSombraChao(g, x, y, w, h, altura, origem, sv, ligada) {
    g.clear();
    if (!ligada) return;
    var dx = sv.x * altura * 0.55, dy = sv.y * altura * 0.4;
    var pts = [[x + dx, y + dy], [x + w + dx, y + dy],
               [x + w + dx * 1.7, y + h + dy * 1.7],
               [x + dx * 1.7, y + h + dy * 1.7]];
    var o = origem;
    var flat = [];
    for (var i = 0; i < 4; i++) {
      var p = proj(pts[i][0], pts[i][1]);
      flat.push(p.x - o.x, p.y - o.y);
    }
    g.poly(flat).fill({ color: 0x080a12, alpha: sv.alpha });
  }

  /* caixa isométrica (móveis), igual ao drawBox do Canvas */
  function caixaIso(g, x, y, w, h, altura, paredeS, paredeE, teto, ox, oy) {
    var o = proj(ox, oy);
    function P(px, py, pz) {
      var p = proj(px, py, pz);
      return [p.x - o.x, p.y - o.y];
    }
    function face(a, b, bt, at, cor) {
      g.poly([a[0], a[1], b[0], b[1], bt[0], bt[1], at[0], at[1]])
       .fill({ color: cor, alpha: 1 });
    }
    var SW = P(x, y + h), SE = P(x + w, y + h), NE = P(x + w, y), NW = P(x, y);
    var SWt = P(x, y + h, altura), SEt = P(x + w, y + h, altura),
        NEt = P(x + w, y, altura), NWt = P(x, y, altura);
    face(SW, SE, SEt, SWt, paredeS);
    face(SE, NE, NEt, SEt, paredeE);
    face(NWt, NEt, SEt, SWt, teto);
    g.poly([NWt[0], NWt[1], NEt[0], NEt[1], SEt[0], SEt[1], SWt[0], SWt[1]])
     .stroke({ color: 0x000000, alpha: 0.35, width: 2 });
  }
  function corHex(css) {
    return parseInt(String(css).replace("#", ""), 16) || 0x888888;
  }

  function texto(txt, tamanho, cor, peso) {
    var t = new PIXI.Text({
      text: txt,
      style: {
        fontFamily: "'Chakra Petch',sans-serif",
        fontSize: tamanho,
        fontWeight: peso || "800",
        fill: cor,
        stroke: { color: 0x000000, width: 3.5, alpha: 0.7 },
        align: "center"
      },
      resolution: 2
    });
    t.anchor.set(0.5, 0.5);
    return t;
  }

  /* chama animada (fogueira/tambor em chamas): a versão Pixi do
     drawFlame; efeitos completos são a Etapa 5 */
  function chama() {
    var g = new PIXI.Graphics();
    g.zIndex = 3;
    g.blendMode = "add";
    return g;
  }
  function desenharChama(g, x, y, s, now) {
    var fl = Math.sin(now * 11 + x) * 4 * s + Math.sin(now * 23) * 2 * s;
    g.clear();
    g.moveTo(-15 * s, 0)
     .quadraticCurveTo(-6 * s, -30 * s - fl, 0, -46 * s - fl)
     .quadraticCurveTo(8 * s, -28 * s + fl, 15 * s, 0)
     .closePath()
     .fill({ color: 0xff8c32, alpha: 0.75 });
    g.moveTo(-8 * s, 0)
     .quadraticCurveTo(-3 * s, -18 * s - fl * 0.6, 0, -28 * s - fl * 0.6)
     .quadraticCurveTo(4 * s, -16 * s + fl * 0.6, 8 * s, 0)
     .closePath()
     .fill({ color: 0xffd278, alpha: 0.95 });
    g.position.set(x, y);
  }

  function brilhoRadial() {
    if (texBrilho) return texBrilho;
    var c = document.createElement("canvas");
    c.width = c.height = 128;
    var g = c.getContext("2d");
    var gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.35, "rgba(255,255,255,0.55)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    texBrilho = PIXI.Texture.from(c);
    return texBrilho;
  }

  /* ---------- chão em blocos ---------- */

  function atualizarChao(d) {
    var TILE = 100, vr = d.viewRect;
    var tx0 = Math.max(0, Math.floor(vr.minX / TILE) - 1),
        tx1 = Math.min(56, Math.ceil(vr.maxX / TILE) + 1),
        ty0 = Math.max(0, Math.floor(vr.minY / TILE) - 1),
        ty1 = Math.min(56, Math.ceil(vr.maxY / TILE) + 1);
    var faixa = tx0 + "," + tx1 + "," + ty0 + "," + ty1;
    if (faixa === faixaTiles) return;   /* câmera dentro da mesma faixa */
    faixaTiles = faixa;
    var vistos = {};
    for (var ty = ty0; ty < ty1; ty++) {
      for (var tx = tx0; tx < tx1; tx++) {
        var chave = tx + "," + ty;
        vistos[chave] = 1;
        var s = tiles[chave];
        if (!s) {
          var cx = tx * TILE + 50, cy = ty * TILE + 50;
          var kind = util.tileKind(cx, cy);
          var nome = util.floorSprite(kind, tx, ty, cx, cy);
          var t = tex[nome];
          if (!t) continue;
          s = new PIXI.Sprite(t);
          var esc = (TILE * 1.045) / t.width;
          var flip = nome !== "pisos-faixa-pedestre" &&
                     util.hash(tx * 7 + 3, ty * 3 + 9) > 0.5;
          s.scale.set(flip ? -esc : esc, esc);
          s.anchor.set(0.5, FLOOR_FY[nome] || 0.44);
          if (kind === "cemetery") s.tint = TINTA.cem;
          var p = proj(cx, cy);
          s.position.set(p.x, p.y);
          s.zIndex = tx + ty;
          /* variação de tom por bloco, como no chunk do Canvas */
          var h2 = util.hash(tx + 40, ty + 17);
          if (h2 > 0.8 || h2 < 0.09) {
            var tom = new PIXI.Graphics();
            tom.poly([0, -25, 50, 0, 0, 25, -50, 0])
               .fill(h2 > 0.8 ? { color: 0x080c06, alpha: 0.06 }
                              : { color: 0xfff0c8, alpha: 0.04 });
            tom.position.set(p.x, p.y);
            tom.zIndex = tx + ty + 0.5;
            chao.addChild(tom);
            s.userData = { tom: tom };
          }
          chao.addChild(s);
          tiles[chave] = s;
        }
        s.visible = true;
        if (s.userData && s.userData.tom) s.userData.tom.visible = true;
      }
    }
    for (var k in tiles) {
      if (!vistos[k]) {
        tiles[k].visible = false;       /* culling: fora da faixa */
        if (tiles[k].userData && tiles[k].userData.tom)
          tiles[k].userData.tom.visible = false;
      }
    }
    /* poda: não guardar o mapa inteiro na memória */
    var total = Object.keys(tiles).length;
    if (total > 1400) {
      for (var k2 in tiles) {
        if (!vistos[k2]) {
          if (tiles[k2].userData && tiles[k2].userData.tom)
            tiles[k2].userData.tom.destroy();
          tiles[k2].destroy();
          delete tiles[k2];
        }
      }
    }
  }

  function montarPontes() {
    [530, 3400].forEach(function (bx) {
      var s = sprite("pisos-ponte", 282, null, false, null);
      if (!s) return;
      s.anchor.set(0.5, FLOOR_FY["pisos-ponte"]);
      var p = proj(bx, 4975);
      s.position.set(p.x, p.y);
      s.zIndex = 100000;
      s.userData.wx = bx; s.userData.wy = 4975;
      chao.addChild(s);
      pontes.push(s);
    });
  }

  /* ---------- vistas de objetos estáticos ---------- */

  function novaVista(x, y) {
    var c = new PIXI.Container();
    c.sortableChildren = true;
    var p = proj(x, y);
    c.position.set(p.x, p.y);
    objetos.addChild(c);
    return { c: c, spr: null, sombra: null, extra: null, rotulo: null };
  }
  function porSprite(v, nome, largura, altura, flip, tinta, baseY) {
    v.spr = sprite(nome, largura, altura, flip, tinta);
    if (v.spr) {
      v.spr.position.y = baseY || 0;
      v.spr.zIndex = 1;
      v.c.addChild(v.spr);
    }
    return v.spr;
  }
  function porSombraElipse(v, rx, ry, alpha, dy) {
    v.sombra = sombraElipse(rx, ry, alpha);
    v.sombra.position.y = dy || 0;
    v.c.addChild(v.sombra);
    return v.sombra;
  }
  function porSombraChao(v) {
    v.sombra = new PIXI.Graphics();
    v.sombra.zIndex = -2;
    v.c.addChild(v.sombra);
    return v.sombra;
  }

  function construirEstatico(o) {
    var hash = util.hash, v;
    switch (o.kind) {
      case "canopy": case "canopyPost":
        return null;                    /* já estão no sprite do posto */
      case "fencePost":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-cerca-ferro", 64, null, hash(o.x, o.y) > 0.5, null, 4);
        break;
      case "woodFence":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-barricada", 82, null, hash(o.x, o.y) > 0.5, null, 4);
        break;
      case "gateHalf":
        v = novaVista(o.x, o.y);
        porSprite(v, o.spr, 84, null, false, null, 5);
        break;
      case "decor": {
        v = novaVista(o.x, o.y);
        var dw = o.spr === "objetos-tambor" ? 36 : o.w * 0.74;
        porSombraElipse(v, dw * 0.42, 9, 0.3, 2);
        porSprite(v, o.spr, dw, null, hash(o.x, o.y) > 0.5, null, 4);
        break;
      }
      case "gateSign": {
        v = novaVista(o.x, o.y);
        var g1 = new PIXI.Graphics();
        g1.rect(-52, -86, 7, 86).fill(0x2a2d36);
        g1.rect(45, -86, 7, 86).fill(0x2a2d36);
        g1.roundRect(-66, -112, 132, 34, 5).fill(0x3a3f4d)
          .stroke({ color: 0x8a93a8, width: 2 });
        g1.zIndex = 1;
        v.c.addChild(g1);
        v.rotulo = texto(o.txt, 15, 0xe8e2cc, "700");
        v.rotulo.position.set(0, -94);
        v.rotulo.zIndex = 2;
        v.c.addChild(v.rotulo);
        break;
      }
      case "sign": {
        v = novaVista(o.x, o.y);
        var sw = Math.max(92, o.txt.length * 10);
        var g2 = new PIXI.Graphics();
        g2.rect(-2, -68, 4, 68).fill(0x4a4e58);
        g2.roundRect(-sw / 2, -100, sw, 32, 4).fill(0x2e5a44)
          .stroke({ color: 0xcfe3d2, width: 1.6 });
        g2.zIndex = 1;
        v.c.addChild(g2);
        v.rotulo = texto(o.txt, 12.5, 0xeef4ea, "700");
        v.rotulo.position.set(0, -83);
        v.rotulo.zIndex = 2;
        v.c.addChild(v.rotulo);
        break;
      }
      case "tomb": case "tombTall": case "cross": {
        v = novaVista(o.x, o.y);
        var tw = (o.kind === "tombTall" ? 76 : o.kind === "cross" ? 66 : 70) *
                 (0.92 + (o.seed || 0.5) * 0.16);
        porSombraElipse(v, tw * 0.42, 7, 0.28, 2);
        var lap = porSprite(v, "objetos-lapides", tw, null,
                            (o.seed || 0) > 0.5, null, 4);
        if (lap) lap.rotation = o.tilt || 0;
        break;
      }
      case "tree": case "deadTree": {
        v = novaVista(o.x, o.y);
        var s2 = 0.82 + ((o.s || 1) - 0.9) * 0.55;
        v.s2 = s2;
        porSombraElipse(v, 40 * s2, 11 * s2, 0.3, 0);
        var tname = o.kind === "deadTree" ? "objetos-arvore"
                  : (o.seed < 0.38 ? "objetos-pinheiro" : "objetos-arvore");
        var th = (o.kind === "deadTree" ? 188 : (o.seed < 0.38 ? 248 : 208)) * s2;
        v.alturaBase = th;
        porSprite(v, tname, null, th, o.seed > 0.5,
                  o.kind === "deadTree" ? TINTA.gray : null, 4);
        break;
      }
      case "bush":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-mato", 58, null, (o.seed || 0) > 0.5, null, 3);
        break;
      case "tallGrass":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-mato", 84, null, o.seed > 0.5, null, 3);
        break;
      case "rock": {
        v = novaVista(o.x, o.y);
        var g3 = new PIXI.Graphics();
        g3.poly([-16, 0, -9, -13, 5, -17, 16, -6, 14, 0]).fill(0x767a76);
        g3.rect(-8, -14, 10, 4).fill({ color: 0xffffff, alpha: 0.18 });
        g3.zIndex = 1;
        v.c.addChild(g3);
        break;
      }
      case "lamp":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-poste", null, 168, hash(o.x, o.y) > 0.5, null, 3);
        break;
      case "car": {
        v = novaVista(o.x, o.y);
        porSombraElipse(v, 98, 18, 0.3, 0);
        var cvar = [null, "hue1", "hue2", "gray"][Math.floor(hash(o.x, o.y) * 4)];
        porSprite(v, "objetos-carro", 228, null, (o.flip || 1) === 1,
                  cvar ? TINTA[cvar] : null, 6);
        break;
      }
      case "pump":
        v = novaVista(o.x, o.y);
        porSombraChao(v);
        porSprite(v, "objetos-bomba-combustivel", null, 82, false, null, 4);
        break;
      case "hay":
        v = novaVista(o.x, o.y);
        porSombraChao(v);
        porSprite(v, "objetos-mato", 90, null, hash(o.x, o.y) > 0.5, TINTA.hay, 4);
        break;
      case "chapel": {
        var cc = proj(o.x, o.y), cb = proj(o.x + 85, o.y + 75);
        v = novaVista(o.x, o.y);
        v.c.position.set(cc.x, cb.y + 5);
        porSombraChao(v);
        porSprite(v, "predios-capela", 248, null, false, null, 0);
        break;
      }
      case "building": {
        var bx = o.x - o.w / 2, by = o.y - o.h;
        var bcx = proj(o.x, by + o.h / 2), bbc = proj(bx + o.w, by + o.h);
        v = novaVista(o.x, o.y);
        v.c.position.set(bcx.x, bbc.y + 5);
        porSombraChao(v);
        var bw = (o.w + o.h) / 2 * 1.12;
        v.largura = bw;
        if (o.label === "terraco") {
          porSprite(v, "predios-predio-terraco", bw, null, false, null, 0);
          v.extra = new PIXI.Graphics();
          var asp = tex["predios-predio-terraco"]
            ? tex["predios-predio-terraco"].height / tex["predios-predio-terraco"].width : 1;
          v.extra.circle(0, -bw * asp - 6, 4).fill(0xff5040);
          v.extra.zIndex = 2;
          v.c.addChild(v.extra);
        } else {
          var bspr = hash(o.x, o.y) < 0.5 ? "predios-casa" : "predios-cabana";
          porSprite(v, bspr, bw, null, false,
                    hash(o.y, o.x) < 0.4 ? TINTA.hue1 : null, 0);
        }
        break;
      }
      case "enterable": {
        var b = o.b, rx = b.x, ry = b.y, rw = b.w, rh = b.h;
        if (b.label === "posto") { rx = 2980; ry = 700; rw = 740; rh = 520; }
        var center = proj(rx + rw / 2, ry + rh / 2), bc2 = proj(rx + rw, ry + rh);
        v = novaVista(o.x, o.y);
        v.c.position.set(center.x, bc2.y + 5);
        porSombraChao(v);
        var width = (rw + rh) / 2 * (b.label === "posto" ? 1.04 : 1.12);
        v.largura = width;
        porSprite(v, b.spr, width, null, false,
                  b.variant ? TINTA[b.variant] : null, 0);
        if (b.sign) {
          var t = tex[b.spr];
          var sh = width * (t ? t.height / t.width : 1);
          var sw2 = Math.max(140, b.sign.length * 12.5);
          v.extra = new PIXI.Container();
          var placa = new PIXI.Graphics();
          placa.roundRect(-sw2 / 2, -17, sw2, 34, 5)
            .fill({ color: 0x26303c, alpha: 0.92 })
            .stroke({ color: 0xffd98f, alpha: 0.65, width: 1.6 });
          v.extra.addChild(placa);
          var rot = texto(b.sign, 17, 0xffd98f, "700");
          v.extra.addChild(rot);
          v.extra.position.set(0, -sh * 0.8);
          v.extra.zIndex = 2;
          v.c.addChild(v.extra);
        }
        break;
      }
      case "porchPost": {
        v = novaVista(o.x, o.y);
        var g4 = new PIXI.Graphics();
        g4.rect(-5, -104, 10, 104).fill(0x5d4630);
        g4.rect(-5, -104, 4, 104).fill(0x6b5238);
        g4.zIndex = 1;
        v.c.addChild(g4);
        break;
      }
      case "rocker": {
        v = novaVista(o.x, o.y);
        var g5 = new PIXI.Graphics();
        g5.moveTo(-18, 0).quadraticCurveTo(0, 7, 18, 0)
          .stroke({ color: 0x4e3926, width: 4 });
        g5.rect(-16, -24, 32, 7).fill(0x5d4630);
        g5.rect(10, -52, 7, 30).fill(0x5d4630);
        g5.rect(-16, -24, 6, 22).fill(0x5d4630);
        g5.zIndex = 1;
        v.c.addChild(g5);
        break;
      }
      case "fireBarrel":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-tambor", null, 54, false, null, 3);
        v.extra = chama();
        v.c.addChild(v.extra);
        break;
      case "sofa": case "table": case "counter": case "bed": case "shelf": {
        v = novaVista(o.x, o.y);
        porSombraChao(v);
        var g6 = new PIXI.Graphics();
        g6.zIndex = 1;
        v.c.addChild(g6);
        v.extra = g6;
        break;
      }
      case "workbenchStatic":
        v = novaVista(o.x, o.y);
        porSprite(v, "objetos-bancada", 106, null, false, null, 5);
        break;
      default:
        return null;
    }
    v.c.zIndex = (o.x + o.y + (o.dOff || 0)) * 10 + 2;
    return v;
  }

  /* móveis: caixas iso redesenhadas (sombra do sol anda devagar) */
  function desenharMovel(v, o, sv, sombras) {
    var g = v.extra;
    g.clear();
    if (o.kind === "sofa") {
      desenharSombraChao(v.sombra, o.x - 55, o.y - 26, 110, 52, 30, proj(o.x, o.y), sv, sombras);
      caixaIso(g, o.x - 55, o.y - 26, 110, 52, 30, 0x5a4a63, 0x4c3e55, 0x665672, o.x, o.y);
      caixaIso(g, o.x - 55, o.y - 26, 110, 16, 52, 0x665672, 0x574a63, 0x71607c, o.x, o.y);
    } else if (o.kind === "table") {
      desenharSombraChao(v.sombra, o.x - 42, o.y - 28, 84, 56, 26, proj(o.x, o.y), sv, sombras);
      caixaIso(g, o.x - 42, o.y - 28, 84, 56, 26, 0x6b4e33, 0x5d432c, 0x7a5a3c, o.x, o.y);
      g.rect(-8, -40, 16, 5).fill(0xe8e0c8);
    } else if (o.kind === "counter") {
      desenharSombraChao(v.sombra, o.x - 70, o.y - 27, 140, 54, 38, proj(o.x, o.y), sv, sombras);
      caixaIso(g, o.x - 70, o.y - 27, 140, 54, 38, 0x7d8489, 0x6b7278, 0x98a0a6, o.x, o.y);
    } else if (o.kind === "bed") {
      desenharSombraChao(v.sombra, o.x - 53, o.y - 38, 106, 76, 24, proj(o.x, o.y), sv, sombras);
      caixaIso(g, o.x - 53, o.y - 38, 106, 76, 24, 0x5d6a7d, 0x4e5a6b, 0x7d8aa0, o.x, o.y);
      caixaIso(g, o.x - 53, o.y - 38, 34, 76, 36, 0xe3dcc8, 0xcfc6ae, 0xefe8d4, o.x, o.y);
    } else if (o.kind === "shelf") {
      desenharSombraChao(v.sombra, o.x - 40, o.y - 20, 80, 40, 86, proj(o.x, o.y), sv, sombras);
      caixaIso(g, o.x - 40, o.y - 20, 80, 40, 86, 0x5d4630, 0x4e3a28, 0x6b5238, o.x, o.y);
      g.rect(-26, -78, 9, 20).fill(0xa03c30);
      g.rect(-14, -74, 9, 16).fill(0x2e5a44);
      g.rect(2, -80, 9, 22).fill(0xc8a44a);
    }
  }

  function atualizarEstatico(v, o, d, now, dt, sv) {
    var fade = util.fadeAlpha, atras = util.playerBehind;
    switch (o.kind) {
      case "tree": case "deadTree": {
        if (o.chops >= 3) { v.c.visible = false; return; }
        var gust = util.windGust(now), wph = now * 0.9 + o.seed * 9;
        var sway = Math.sin(wph) * 0.016 * gust + 0.008 * gust;
        var th = v.alturaBase * (1 - o.chops * 0.2);
        if (v.spr) {
          redimensionar(v.spr, null, th, o.seed > 0.5);
          v.spr.rotation = sway + o.chops * 0.07;
          v.spr.skew.x = -Math.sin(wph - 0.85) * 0.028 * gust;
          v.spr.alpha = fade(o, atras(o, 80 * v.s2, th), 0.42);
        }
        var p = proj(o.x, o.y);
        v.c.position.x = p.x + (o.shakeT > 0 ? Math.sin(now * 46) * 3 : 0);
        if (v.sombra) {
          v.sombra.position.set(sv.x * 44 * v.s2, sv.y * 22 * v.s2);
          v.sombra.alpha = sv.alpha;
        }
        break;
      }
      case "bush": {
        var bph = now * 1.35 + (o.seed || 0.5) * 11, bg = util.windGust(now);
        if (v.spr) {
          v.spr.rotation = Math.sin(bph) * 0.022 * bg;
          v.spr.skew.x = -Math.sin(bph - 0.7) * 0.045 * bg;
          v.spr.scale.y = v.spr.userData.esc * (1 + Math.sin(bph * 1.7) * 0.014 * bg);
        }
        break;
      }
      case "tallGrass": {
        var gph = now * 1.7 + o.seed * 12, gg = util.windGust(now);
        var wave = Math.sin(now * 2.1 - (o.x + o.y) * 0.004 + o.seed * 5);
        if (v.spr) {
          v.spr.rotation = Math.sin(gph) * 0.03 * gg + wave * 0.018 * gg;
          v.spr.skew.x = -(Math.sin(gph - 0.8) * 0.07 + wave * 0.05) * gg;
          v.spr.scale.y = v.spr.userData.esc * (1 - Math.abs(wave) * 0.02 * gg);
        }
        break;
      }
      case "lamp":
        if (v.spr) v.spr.alpha = fade(o, atras(o, 34, 182), 0.4);
        break;
      case "gateSign":
        v.c.alpha = fade(o, atras(o, 76, 130), 0.4);
        break;
      case "sign":
        v.c.alpha = fade(o, atras(o, 58, 118), 0.4);
        break;
      case "car":
        if (v.sombra) {
          v.sombra.position.set(sv.x * 36, sv.y * 16);
          v.sombra.alpha = sv.alpha;
        }
        break;
      case "pump":
        desenharSombraChao(v.sombra, o.x - 20, o.y - 16, 40, 32, 52,
                           proj(o.x, o.y), sv, d.sombras);
        break;
      case "hay":
        desenharSombraChao(v.sombra, o.x - 38, o.y - 28, 76, 56, 44,
                           proj(o.x, o.y), sv, d.sombras);
        break;
      case "chapel": {
        desenharSombraChao(v.sombra, o.x - 85, o.y - 75, 170, 150, 120,
                           v.c.position, sv, d.sombras);
        if (v.spr) v.spr.alpha = fade(o, atras(o, 120, 240), 0.45);
        break;
      }
      case "building": {
        var bx = o.x - o.w / 2, by = o.y - o.h;
        desenharSombraChao(v.sombra, bx, by, o.w, o.h, o.H,
                           v.c.position, sv, d.sombras);
        var bAlpha = fade(o, atras(o, (o.w + o.h) / 4 + 30, o.H + 230), 0.45);
        if (v.spr) v.spr.alpha = bAlpha;
        if (v.extra) v.extra.visible = Math.sin(now * 2.4) > 0.4;
        break;
      }
      case "enterable": {
        var b = o.b, rx = b.x, ry = b.y, rw = b.w, rh = b.h;
        if (b.label === "posto") { rx = 2980; ry = 700; rw = 740; rh = 520; }
        desenharSombraChao(v.sombra, b.x, b.y, b.w, b.h, b.H,
                           v.c.position, sv, d.sombras);
        var alvo = 1;
        if (util.playerInside(b)) alvo = 0.13;
        else if (d.player && d.player.x > rx - 80 && d.player.x < rx + rw + 80 &&
                 d.player.y > ry - 210 && d.player.y < ry + rh + 6) alvo = 0.5;
        if (b._a === undefined) b._a = alvo;
        b._a += (alvo - b._a) * (1 - Math.exp(-dt * 10.5));
        if (v.spr) v.spr.alpha = b._a;
        if (v.extra) v.extra.visible = b._a > 0.6;
        break;
      }
      case "fireBarrel":
        if (v.extra) desenharChama(v.extra, 0, -54, 1, now);
        break;
      case "sofa": case "table": case "counter": case "bed":
        desenharMovel(v, o, sv, d.sombras);
        break;
      case "shelf":
        desenharMovel(v, o, sv, d.sombras);
        v.c.alpha = fade(o, atras(o, 52, 110), 0.45);
        break;
    }
  }

  /* ---------- objetos dinâmicos do mundo ---------- */

  function construirDinamico(tipo, o, d) {
    var hash = util.hash, v = novaVista(o.x, o.y);
    if (tipo === "crate") {
      porSombraElipse(v, 34, 9, 0.32, 2);
      v.brilho = new PIXI.Sprite(brilhoRadial());
      v.brilho.anchor.set(0.5, 0.5);
      v.brilho.width = v.brilho.height = 116;
      v.brilho.position.y = -24;
      v.brilho.blendMode = "add";
      v.brilho.zIndex = 0;
      v.c.addChild(v.brilho);
      porSprite(v, "objetos-caixa", 60, null, hash(o.x, o.y) > 0.5, null, 5);
      v.anel = new PIXI.Graphics();
      v.anel.ellipse(0, 3, 36, 10)
        .stroke({ color: corHex(d.rarity[o.rarity] || "#c8b98f"), width: 2.2 });
      v.anel.zIndex = 2;
      v.c.addChild(v.anel);
      v.icone = sprite(d.crateSpr[o.type] || "itens-comida", null, 32, false, null);
      if (v.icone) { v.icone.zIndex = 3; v.c.addChild(v.icone); }
    } else if (tipo === "node") {
      porSombraElipse(v, 40, 10, 0.3, 2);
      var spr = o.kind === "wood" ? "itens-madeira" : "itens-metal";
      porSprite(v, spr, 84, null, hash(o.x, o.y) > 0.5, null, 5);
      v.icone = sprite(spr, null, 28, false, null);
      if (v.icone) { v.icone.zIndex = 3; v.c.addChild(v.icone); }
    } else if (tipo === "barrel") {
      porSombraElipse(v, 24, 7, 0.32, 2);
      porSprite(v, "objetos-tambor", null, 56, false, null, 4);
      v.rotulo = texto("!", 15, 0xf2d492, "800");
      v.rotulo.position.set(0, -30);
      v.rotulo.zIndex = 2;
      v.c.addChild(v.rotulo);
    } else if (tipo === "trap") {
      porSombraElipse(v, 38, 11, 0.3, 0);
      porSprite(v, "itens-armadilha", 82, null, false, null, 6);
    } else if (tipo === "structure") {
      porSombraElipse(v, 44, 11, 0.3, 3);
      var def = d.buildDefs[o.kind];
      if (o.kind === "campfire") {
        porSprite(v, "objetos-fogueira", 96, null, false, null, 6);
        v.extra = chama();
        v.c.addChild(v.extra);
      } else if (o.kind === "chest") {
        porSprite(v, "objetos-bau", 92, null, !!o.rot, null, 5);
      } else if (o.kind === "workbench") {
        porSprite(v, "objetos-bancada", 106, null, !!o.rot, null, 5);
      } else if (o.kind === "gate") {
        porSprite(v, def.spr, 140, null, !!o.rot, null, 5);
        v.abertoEsq = sprite("objetos-portao-esquerda", 76, null, false, null);
        v.abertoDir = sprite("objetos-portao-direita", 76, null, false, null);
        [v.abertoEsq, v.abertoDir].forEach(function (s, i) {
          if (!s) return;
          s.position.set(i === 0 ? -34 : 34, 5);
          s.zIndex = 1;
          v.c.addChild(s);
        });
        v.rotulo = texto("PORTÃO", 13, 0xffb454, "800");
        v.rotulo.position.set(0, -118);
        v.rotulo.zIndex = 3;
        v.c.addChild(v.rotulo);
      } else {
        var sw = { wall: 150, fence: 118, barricade: 140 }[o.kind] || 132;
        porSprite(v, def.spr, sw, null, !!o.rot, null, 5);
      }
      v.dano = new PIXI.Graphics();
      v.dano.ellipse(0, -42, 48, 38).fill({ color: 0xff5032, alpha: 1 });
      v.dano.zIndex = 2;
      v.dano.visible = false;
      v.c.addChild(v.dano);
      v.hp = new PIXI.Graphics();
      v.hp.zIndex = 4;
      v.c.addChild(v.hp);
    } else if (tipo === "moto") {
      porSombraElipse(v, 47, 10, 0.3, 0);
      porSprite(v, "objetos-moto", 124, null, false, null, 6);
      v.rotulo = texto("⛽ sem combustível", 15, 0xffb454, "700");
      v.rotulo.zIndex = 3;
      v.c.addChild(v.rotulo);
    } else if (tipo === "car") {
      porSombraElipse(v, 98, 18, 0.3, 0);
      porSprite(v, "objetos-carro", 228, null, false, null, 8);
      v.rotulo = texto("", 14.5, 0xffd98f, "800");
      v.rotulo.zIndex = 3;
      v.c.addChild(v.rotulo);
    }
    return v;
  }

  function atualizarDinamico(tipo, v, o, d, now, sv) {
    var p = proj(o.x, o.y);
    v.c.position.set(p.x, p.y);
    if (tipo === "crate") {
      v.c.zIndex = (o.x + o.y + 8) * 10 + 2;
      if (v.spr) {
        v.spr.tint = o.opened ? TINTA.dark : 0xffffff;
        v.spr.alpha = o.opened ? 0.9 : 1;
      }
      var rara = !o.opened && o.rarity !== "comum";
      v.brilho.visible = rara;
      if (rara) {
        v.brilho.tint = o.rarity === "epico" ? 0xc86ae0 : 0x4fa3e0;
        v.brilho.alpha = 0.34 + 0.18 * Math.sin(now * 4 + o.x);
      }
      v.anel.visible = !o.opened;
      if (v.icone) {
        v.icone.visible = !o.opened;
        v.icone.position.y = -58 + Math.sin(now * 3 + o.x) * 3.5;
      }
    } else if (tipo === "node") {
      v.c.zIndex = (o.x + o.y + 8) * 10 + 2;
      if (v.icone) v.icone.position.y = -64 + Math.sin(now * 3 + o.x) * 3;
    } else if (tipo === "barrel") {
      v.c.zIndex = (o.x + o.y + 8) * 10 + 2;
    } else if (tipo === "trap") {
      v.c.zIndex = (o.x + o.y - 6) * 10 + 0;
    } else if (tipo === "structure") {
      var def = d.buildDefs[o.kind];
      var soff = (o.kind === "campfire" || o.kind === "chest" ||
                  o.kind === "workbench") ? 12 : (o.rot ? def.w / 4 : def.h / 4);
      v.c.zIndex = (o.x + o.y + soff) * 10 + 2;
      if (o.kind === "wall" || o.kind === "gate" || o.kind === "fence" ||
          o.kind === "barricade")
        v.c.alpha = util.fadeAlpha(o, util.playerBehind(o, 84, 140), 0.45);
      else v.c.alpha = 1;
      if (o.kind === "campfire" && v.extra)
        desenharChama(v.extra, 0, -30, 0.8, now);
      if (o.kind === "gate") {
        var aberto = !!(o.solidRef && o.solidRef.open);
        if (v.spr) v.spr.visible = !aberto;
        if (v.abertoEsq) v.abertoEsq.visible = aberto;
        if (v.abertoDir) v.abertoDir.visible = aberto;
        if (v.rotulo) {
          var rot = aberto ? "ABERTO" : "PORTÃO";
          if (v.rotulo.text !== rot) {
            v.rotulo.text = rot;
            v.rotulo.style.fill = aberto ? 0x93c25e : 0xffb454;
          }
        }
      }
      v.dano.visible = o.hurtT > 0;
      if (v.dano.visible) v.dano.alpha = clamp(o.hurtT * 1.4, 0, 1);
      v.hp.clear();
      if (o.hp < o.maxHp) {
        v.hp.rect(-30, -108, 60, 6).fill({ color: 0x000000, alpha: 0.55 });
        v.hp.rect(-29, -107, 58 * clamp(o.hp / o.maxHp, 0, 1), 4).fill(0x93c25e);
      }
    } else if (tipo === "moto" || tipo === "car") {
      v.c.zIndex = (o.x + o.y + (tipo === "car" ? 10 : 8)) * 10 + 3;
      var sd = util.screenDirFromWorld(Math.cos(o.face), Math.sin(o.face));
      if (v.sombra) {
        v.sombra.position.set(sv.x * (tipo === "car" ? 44 : 30),
                              sv.y * (tipo === "car" ? 18 : 14));
        v.sombra.alpha = sv.alpha;
      }
      if (v.spr) {
        var esc = v.spr.userData.esc;
        v.spr.scale.x = sd.x > 0 ? -esc : esc;
        v.spr.rotation = sd.y * (tipo === "car" ? 0.05 : 0.06) *
                         (sd.x > 0 ? -1 : 1);
      }
      var distP = d.player
        ? Math.hypot(d.player.x - o.x, d.player.y - o.y) : 9999;
      if (tipo === "moto") {
        var mostra = !o.hasFuel && d.state === "playing" && distP < 620;
        v.rotulo.visible = mostra;
        if (mostra)
          v.rotulo.position.set(0, -96 + Math.sin(now * 3.4) * 4);
      } else {
        var dirigindo = d.player && d.player.riding &&
                        d.player.vehicle === "car";
        var mostra2 = d.state === "playing" && distP < 560 && !dirigindo;
        v.rotulo.visible = mostra2;
        if (mostra2) {
          var txt = "🚗 carro · tanque " + Math.round(o.fuel) + "%";
          if (v.rotulo.text !== txt) v.rotulo.text = txt;
          v.rotulo.position.set(0, -134 + Math.sin(now * 3.4) * 4);
        }
      }
    }
  }

  /* ---------- sincronização com culling ---------- */

  function naTela(d, x, y, mx, my) {
    var p = proj(x, y), c = proj(d.cam.x, d.cam.y);
    var sx = d.W / 2 + (p.x - c.x) * d.zoom;
    var sy = d.H / 2 + (p.y - c.y) * d.zoom;
    return sx > -mx && sx < d.W + mx && sy > -my && sy < d.H + 320;
  }

  function sincronizarEstaticos(d, now, dt, sv) {
    if (d.statics !== refEstaticos) {
      /* mundo reconstruído (novo jogo): vistas antigas fora */
      vistasEstaticas.forEach(function (v) { if (v) v.c.destroy({ children: true }); });
      vistasEstaticas.clear();
      refEstaticos = d.statics;
    }
    for (var i = 0; i < d.statics.length; i++) {
      var o = d.statics[i];
      var grande = o.kind === "enterable" || o.kind === "building" ||
                   o.kind === "chapel";
      var visivel = naTela(d, o.x, o.y, grande ? 720 : 300, grande ? 640 : 420);
      var v = vistasEstaticas.get(o);
      if (!visivel) {
        if (v) v.c.visible = false;
        continue;
      }
      if (v === undefined) {
        v = construirEstatico(o);
        vistasEstaticas.set(o, v);
      }
      if (!v) continue;
      v.c.visible = true;
      atualizarEstatico(v, o, d, now, dt, sv);
    }
  }

  function sincronizarDinamicos(d, now, sv) {
    carimbo++;
    var listas = [
      ["crate", d.crates, 240, function (o) { return true; }],
      ["node", d.nodes, 240, function (o) { return o.amount > 0; }],
      ["barrel", d.barrels, 240, function (o) { return !o.dead; }],
      ["structure", d.structures, 340, function () { return true; }],
      ["trap", d.traps, 200, function () { return true; }],
      ["moto", [d.moto], 320, function () { return true; }],
      ["car", [d.car], 360, function () { return true; }]
    ];
    listas.forEach(function (item) {
      var tipo = item[0], lista = item[1], margem = item[2], vale = item[3];
      for (var i = 0; i < lista.length; i++) {
        var o = lista[i];
        if (!o) continue;
        var v = vistasDinamicas.get(o);
        if (v) v.carimbo = carimbo;
        if (!vale(o) || !naTela(d, o.x, o.y, margem, margem)) {
          if (v) v.c.visible = false;
          continue;
        }
        if (!v) {
          v = construirDinamico(tipo, o, d);
          v.carimbo = carimbo;
          vistasDinamicas.set(o, v);
        }
        v.c.visible = true;
        atualizarDinamico(tipo, v, o, d, now, sv);
      }
    });
    /* objetos removidos do jogo (construção destruída, novo jogo...) */
    vistasDinamicas.forEach(function (v, o) {
      if (v.carimbo !== carimbo) {
        v.c.destroy({ children: true });
        vistasDinamicas.delete(o);
      }
    });
  }

  /* ---------- entrada ---------- */

  function ajustarResolucao(d) {
    var preset = DPR_QUALIDADE[d.quality] || DPR_QUALIDADE.alto;
    var res = Math.min(window.devicePixelRatio || 1, preset[0]);
    var px = d.W * d.H * res * res;
    if (px > preset[1]) res *= Math.sqrt(preset[1] / px);
    if (Math.abs(res - ultimoRes) > 0.01) {
      ultimoRes = res;
      app.renderer.resolution = res;
      app.renderer.resize(d.W, d.H);
    }
  }

  function desenhar(now, dt) {
    if (!ativo) return;
    var d = window.EstradaMorta.mundo();
    dados = d;
    ajustarResolucao(d);
    /* câmera: a mesma do jogo (já suave), com o mesmo tremor */
    camera.x = d.cam.x;
    camera.y = d.cam.y;
    camera.zoom = d.zoom;
    camera.aplicar(raiz, d.W, d.H, d.shake.x, d.shake.y);
    atualizarChao(d);
    pontes.forEach(function (s) {
      s.visible = naTela(d, s.userData.wx, s.userData.wy, 340, 260);
    });
    var sv = util.shadowVec();
    sincronizarEstaticos(d, now, dt, sv);
    sincronizarDinamicos(d, now, sv);
    app.renderer.render(app.stage);
  }

  function iniciar(aplicacao, texturas) {
    app = aplicacao;
    tex = texturas;
    util = window.EstradaMorta.util;
    camera = new EM.render.CameraIso();
    raiz = new PIXI.Container();
    chao = new PIXI.Container();
    chao.sortableChildren = true;
    chao.zIndex = -1;
    objetos = new PIXI.Container();
    objetos.sortableChildren = true;
    objetos.zIndex = 1;
    raiz.sortableChildren = true;
    raiz.addChild(chao);
    raiz.addChild(objetos);
    app.stage.addChild(raiz);
    montarPontes();
    ativo = true;
    window.EstradaMorta.definirMundoPixi(true, desenhar);
    return true;
  }

  function desligar() {
    ativo = false;
    if (window.EstradaMorta) window.EstradaMorta.definirMundoPixi(false, null);
  }

  return {
    etapa: 2,
    get ativo() { return ativo; },
    iniciar: iniciar,
    desenhar: desenhar,
    desligar: desligar,
    /* prova acessível p/ teste */
    _estado: function () {
      return { ativo: ativo, tiles: Object.keys(tiles).length,
               estaticos: vistasEstaticas.size,
               dinamicos: vistasDinamicas.size };
    }
  };
})();
