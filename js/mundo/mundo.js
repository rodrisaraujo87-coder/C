/* Estrada Morta v21 — mundo: cidadezinha isométrica em tiles.
   Ruas, calçadas, grama, 16 casas exploráveis (telhado some ao entrar,
   paredes da frente ficam transparentes), móveis com loot, portas que
   abrem/fecham, árvores, carros e postes. Colisão em grade de tiles. */
(function () {
  "use strict";
  window.EM = window.EM || {};
  var MAP_W = 72, MAP_H = 72, WALL_H = 74;

  EM.Itens = {
    comida:   { nome: "Comida enlatada", icone: "assets/sprites/itens-comida.webp", uso: "Comer" },
    agua:     { nome: "Garrafa de água", icone: "assets/sprites/itens-agua.webp", uso: "Beber" },
    bandagem: { nome: "Bandagem", icone: "assets/sprites/itens-bandagem.webp", uso: "Usar" },
    kit:      { nome: "Kit médico", icone: "assets/sprites/itens-kit-medico.webp", uso: "Usar" },
    municao:  { nome: "Munição de pistola", icone: "assets/sprites/itens-municao-pistola.webp", uso: null }
  };
  EM.Armas = {
    facao:   { nome: "Facão", tipo: "melee", dano: 36, alcance: 1.45, recarga: 0.42, sprite: "facao", altura: 40 },
    machado: { nome: "Machado", tipo: "melee", dano: 58, alcance: 1.5, recarga: 0.68, sprite: "machado", altura: 46 },
    pistola: { nome: "Pistola", tipo: "tiro", dano: 55, alcance: 11, recarga: 0.36, sprite: "pistola", altura: 34, pente: 8 }
  };

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shade(hex, f) {
    var r = Math.min(255, ((hex >> 16) & 255) * f), g = Math.min(255, ((hex >> 8) & 255) * f),
        b = Math.min(255, (hex & 255) * f);
    return (r << 16) | (g << 8) | b;
  }

  var HOUSE_DEFS = [
    { x: 6,  y: 6,  w: 9, h: 7, nome: "Casa da Rua das Flores", tema: "casa",    parede: 0xd9c9a3, telhado: 0x8a4632 },
    { x: 20, y: 5,  w: 8, h: 7, nome: "Casa azul",              tema: "casa",    parede: 0xa9bfd0, telhado: 0x4c5a68 },
    { x: 6,  y: 19, w: 8, h: 7, nome: "Casa da esquina",        tema: "casa",    parede: 0xcbb59a, telhado: 0x74553a },
    { x: 19, y: 18, w: 10, h: 8, nome: "Mercadinho Bom Preço",  tema: "mercado", parede: 0xd8d2b8, telhado: 0x3f6b5a },
    { x: 44, y: 6,  w: 9, h: 7, nome: "Casa do jardim",         tema: "casa",    parede: 0xc9d2ae, telhado: 0x8a4632 },
    { x: 58, y: 5,  w: 8, h: 8, nome: "Casa grande",            tema: "casa",    parede: 0xe0d3b8, telhado: 0x5d4a68 },
    { x: 44, y: 19, w: 9, h: 7, nome: "Posto policial",         tema: "policia", parede: 0xb8c4cc, telhado: 0x37424e },
    { x: 58, y: 20, w: 8, h: 7, nome: "Casa amarela",           tema: "casa",    parede: 0xe3cf92, telhado: 0x8a5a32 },
    { x: 6,  y: 45, w: 9, h: 7, nome: "Casa do quintal",        tema: "casa",    parede: 0xd3b8a6, telhado: 0x74553a },
    { x: 20, y: 46, w: 8, h: 7, nome: "Casa verde",             tema: "casa",    parede: 0xaec4a4, telhado: 0x4c5a68 },
    { x: 6,  y: 58, w: 9, h: 7, nome: "Oficina do Zé",          tema: "oficina", parede: 0xc2b49c, telhado: 0x5a5a5e },
    { x: 20, y: 58, w: 9, h: 7, nome: "Casa da varanda",        tema: "casa",    parede: 0xdcc7ac, telhado: 0x8a4632 },
    { x: 44, y: 45, w: 10, h: 8, nome: "Clínica Santa Rita",    tema: "clinica", parede: 0xe4e6da, telhado: 0x4a7d8c },
    { x: 58, y: 46, w: 8, h: 7, nome: "Casa de tijolos",        tema: "casa",    parede: 0xc08a6e, telhado: 0x5d4034 },
    { x: 45, y: 59, w: 8, h: 7, nome: "Casa do fundo",          tema: "casa",    parede: 0xcdbfa5, telhado: 0x74553a },
    { x: 58, y: 59, w: 8, h: 7, nome: "Casa do portão",         tema: "casa",    parede: 0xb9c8b4, telhado: 0x8a4632 }
  ];

  function generate() {
    var R = EM.Render, rand = rng(20261231);
    /* limpa o mundo anterior */
    var layer = R.R.world;
    while (layer.children.length) {
      var ch = layer.children[0];
      layer.removeChild(ch); ch.destroy({ children: true });
    }
    var W = {
      w: MAP_W, h: MAP_H,
      tiles: new Uint8Array(MAP_W * MAP_H),   /* 0 grama 1 rua 2 calçada 3 terra 4 madeira 5 piso frio 6 concreto */
      solid: new Uint8Array(MAP_W * MAP_H),
      walls: new Uint8Array(MAP_W * MAP_H),
      houses: [], containers: [], doors: [], lamps: [], beds: [],
      highlight: null, spawn: { x: 8.5, y: 9.5 }
    };
    function idx(x, y) { return y * MAP_W + x; }
    function setTile(x, y, t) { if (x >= 0 && y >= 0 && x < MAP_W && y < MAP_H) W.tiles[idx(x, y)] = t; }
    function setSolid(x, y, wall) {
      if (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H) return;
      W.solid[idx(x, y)] = 1; if (wall) W.walls[idx(x, y)] = 1;
    }
    /* ---- base: grama com manchas de terra ---- */
    var x, y, i;
    for (i = 0; i < 90; i++) {
      var cx = (rand() * MAP_W) | 0, cy = (rand() * MAP_H) | 0, r = 1 + rand() * 2.4;
      for (y = Math.max(0, cy - 3); y < Math.min(MAP_H, cy + 4); y++)
        for (x = Math.max(0, cx - 3); x < Math.min(MAP_W, cx + 4); x++)
          if (Math.hypot(x - cx, y - cy) < r && rand() < 0.75) setTile(x, y, 3);
    }
    /* ---- ruas em cruz + calçadas ---- */
    for (y = 0; y < MAP_H; y++) { for (x = 34; x <= 37; x++) setTile(x, y, 1); setTile(33, y, 2); setTile(38, y, 2); }
    for (x = 0; x < MAP_W; x++) { for (y = 34; y <= 37; y++) setTile(x, y, 1); setTile(x, 33, 2); setTile(x, 38, 2); }
    /* bordas do mapa: mata fechada (sólida) */
    for (i = 0; i < MAP_W; i++) { setSolid(i, 0); setSolid(i, 1); setSolid(i, MAP_H - 1); setSolid(i, MAP_H - 2); }
    for (i = 0; i < MAP_H; i++) { setSolid(0, i); setSolid(1, i); setSolid(MAP_W - 1, i); setSolid(MAP_W - 2, i); }

    /* ---- casas ---- */
    HOUSE_DEFS.forEach(function (def, hi) {
      var house = {
        id: hi, x: def.x, y: def.y, w: def.w, h: def.h, nome: def.nome, tema: def.tema,
        parede: def.parede, telhado: def.telhado, frontWalls: [], roof: null, roofAlpha: 1
      };
      var doorX = def.x + ((def.w / 2) | 0), doorY = def.y + def.h - 1;
      house.doorX = doorX; house.doorY = doorY;
      var floorType = (def.tema === "clinica" || def.tema === "mercado" || def.tema === "policia") ? 5
                    : def.tema === "oficina" ? 6 : 4;
      for (y = def.y; y < def.y + def.h; y++)
        for (x = def.x; x < def.x + def.w; x++) setTile(x, y, floorType);
      /* caminho de terra da porta até a rua/calçada mais próxima */
      var py = doorY + 1;
      while (py < MAP_H - 2 && W.tiles[idx(doorX, py)] === 0) { setTile(doorX, py, 3); py++; }
      /* paredes do perímetro (porta fica aberta no tile) */
      for (x = def.x; x < def.x + def.w; x++) {
        addWall(house, x, def.y, false);
        if (x !== doorX) addWall(house, x, def.y + def.h - 1, true);
      }
      for (y = def.y + 1; y < def.y + def.h - 1; y++) {
        addWall(house, def.x, y, false);
        addWall(house, def.x + def.w - 1, y, true);
      }
      /* divisória interna com vão */
      var partX = def.x + Math.max(3, (def.w / 2) | 0);
      var gapY = def.y + 2 + ((rand() * (def.h - 4)) | 0);
      house.partX = partX;
      /* divisória para antes da sala sul: a porta nunca cai num beco */
      for (y = def.y + 1; y < def.y + def.h - 2; y++) {
        if (y === gapY) continue;
        addWall(house, partX, y, true, true);
      }
      /* porta */
      var door = { id: W.doors.length, x: doorX, y: doorY, house: house, open: false, broken: false, hp: 70, gfx: null };
      door.gfx = drawDoor(door);
      W.doors.push(door); house.door = door;
      /* telhado */
      house.roof = drawRoof(house);
      layer.addChild(house.roof);
      /* móveis + loot */
      furnish(W, house, rand, setSolid);
      W.houses.push(house);
    });

    function addWall(house, wx, wy, front, inner) {
      setSolid(wx, wy, true);
      var colors = {
        top: shade(house.parede, 1.08),
        south: shade(house.parede, front ? 0.92 : 0.8),
        east: shade(house.parede, 0.72)
      };
      if (inner) { colors.top = 0xe8e0cc; colors.south = 0xd8cdb2; colors.east = 0xc4b696; }
      var g = R.box(1, 1, WALL_H, colors);
      var p = R.iso(wx, wy); g.position.set(p.x, p.y);
      g.zIndex = (wx + wy) * 10 + 4;
      /* janela em algumas paredes da frente */
      if (front && !inner && ((wx * 7 + wy * 13) % 3 === 0)) {
        var win = new PIXI.Graphics();
        var south = (wy === house.y + house.h - 1);
        var pts = south ? [[-32, -36], [-8, -24], [-8, -2], [-32, -14]]
                        : [[8, -30], [32, -42], [32, -20], [8, -8]];
        win.poly(pts.flat())
          .fill({ color: 0x2c3e4a, alpha: 0.92 })
          .stroke({ width: 2, color: 0xf0ead8, alpha: 0.85 });
        g.addChild(win);
      }
      layer.addChild(g);
      if (front) house.frontWalls.push(g);
      return g;
    }
    function drawDoor(door) {
      var g = new PIXI.Container();
      var panel = R.box(0.94, 0.94, 68, { top: 0x7a5636, south: 0x6b4a2e, east: 0x54381f });
      var knob = new PIXI.Graphics();
      knob.circle(-14, -8, 3.4).fill(0xd8c796);
      panel.addChild(knob);
      var off = R.iso(0.03, 0.03); panel.position.set(off.x, off.y);
      g.addChild(panel); g.userData = { panel: panel };
      var p = R.iso(door.x, door.y); g.position.set(p.x, p.y);
      g.zIndex = (door.x + door.y) * 10 + 4;
      layer.addChild(g);
      return g;
    }
    function drawRoof(house) {
      var g = new PIXI.Graphics();
      var x0 = house.x - 0.35, y0 = house.y - 0.35, x1 = house.x + house.w + 0.35, y1 = house.y + house.h + 0.35;
      var yMid = (y0 + y1) / 2, H = WALL_H, RH = WALL_H + 36;
      var A = R.iso(x0, y0), B = R.iso(x1, y0), C = R.iso(x1, y1), D = R.iso(x0, y1);
      var RA = R.iso(x0, yMid), RB = R.iso(x1, yMid);
      var colN = shade(house.telhado, 0.82), colS = house.telhado, colG = shade(house.parede, 0.95);
      /* empenas (triângulos laterais) */
      g.poly([A.x, A.y - H, D.x, D.y - H, RA.x, RA.y - RH]).fill(colG);
      g.poly([B.x, B.y - H, C.x, C.y - H, RB.x, RB.y - RH]).fill(shade(colG, 0.85));
      /* planos do telhado */
      g.poly([A.x, A.y - H, B.x, B.y - H, RB.x, RB.y - RH, RA.x, RA.y - RH]).fill(colN);
      g.poly([RA.x, RA.y - RH, RB.x, RB.y - RH, C.x, C.y - H, D.x, D.y - H]).fill(colS);
      /* linhas de telha no plano sul */
      for (var t = 0.22; t < 1; t += 0.22) {
        var lx1 = RA.x + (D.x - RA.x) * t, ly1 = (RA.y - RH) + ((D.y - H) - (RA.y - RH)) * t;
        var lx2 = RB.x + (C.x - RB.x) * t, ly2 = (RB.y - RH) + ((C.y - H) - (RB.y - RH)) * t;
        g.moveTo(lx1, ly1).lineTo(lx2, ly2).stroke({ width: 1.6, color: 0x000000, alpha: 0.16 });
      }
      g.moveTo(RA.x, RA.y - RH).lineTo(RB.x, RB.y - RH)
        .stroke({ width: 4, color: shade(house.telhado, 0.62), alpha: 0.9 });
      g.zIndex = (house.x + house.w + house.y + house.h) * 10 + 60;
      return g;
    }

    /* ---- chão (um Graphics só: rápido no celular) ---- */
    var ground = new PIXI.Graphics(); ground.zIndex = -1000;
    var TILE_COLORS = [0x5d7a3c, 0x3c4048, 0x9a968c, 0x7a6248, 0x9a7648, 0xb9beb4, 0x8b8d88];
    for (y = 0; y < MAP_H; y++) for (x = 0; x < MAP_W; x++) {
      var t = W.tiles[idx(x, y)];
      var v = 0.92 + ((x * 31 + y * 57) % 13) / 13 * 0.16;
      R.diamond(ground, x, y, shade(TILE_COLORS[t], v));
      if (t === 4) { /* tábuas */
        var a = R.iso(x, y + 0.33), b = R.iso(x + 1, y + 0.33), c2 = R.iso(x, y + 0.66), d2 = R.iso(x + 1, y + 0.66);
        ground.moveTo(a.x, a.y).lineTo(b.x, b.y).stroke({ width: 1.2, color: 0x000000, alpha: 0.14 });
        ground.moveTo(c2.x, c2.y).lineTo(d2.x, d2.y).stroke({ width: 1.2, color: 0x000000, alpha: 0.14 });
      }
      if (t === 2 || t === 5) {
        var e1 = R.iso(x, y), e2 = R.iso(x + 1, y), e3 = R.iso(x + 1, y + 1), e4 = R.iso(x, y + 1);
        ground.poly([e1.x, e1.y, e2.x, e2.y, e3.x, e3.y, e4.x, e4.y])
          .stroke({ width: 1, color: 0x000000, alpha: 0.13 });
      }
      if (t === 0 && (x * 17 + y * 29) % 7 === 0) { /* tufos de grama */
        var gp = R.iso(x + 0.5, y + 0.5);
        ground.moveTo(gp.x - 5, gp.y).lineTo(gp.x - 2, gp.y - 8).lineTo(gp.x + 1, gp.y)
          .lineTo(gp.x + 4, gp.y - 9).lineTo(gp.x + 7, gp.y)
          .stroke({ width: 1.8, color: 0x47632e, alpha: 0.8 });
      }
    }
    /* faixas das ruas */
    for (i = 2; i < MAP_H - 2; i += 3) {
      if (i >= 32 && i <= 39) continue;
      var p1 = R.iso(35.85, i), p2 = R.iso(35.85, i + 1.4);
      ground.moveTo(p1.x, p1.y).lineTo(p2.x, p2.y).stroke({ width: 4, color: 0xd8c25a, alpha: 0.75 });
      var p3 = R.iso(i, 35.85), p4 = R.iso(i + 1.4, 35.85);
      ground.moveTo(p3.x, p3.y).lineTo(p4.x, p4.y).stroke({ width: 4, color: 0xd8c25a, alpha: 0.75 });
    }
    layer.addChild(ground);

    /* ---- natureza e rua: árvores, arbustos, carros, postes ---- */
    function nearHouse(x, y) {
      return W.houses.some(function (hs) {
        return x >= hs.x - 2 && x < hs.x + hs.w + 2 && y >= hs.y - 2 && y < hs.y + hs.h + 2;
      });
    }
    var placed = 0, guard = 0;
    while (placed < 150 && guard++ < 3000) {
      x = 2 + ((rand() * (MAP_W - 4)) | 0); y = 2 + ((rand() * (MAP_H - 4)) | 0);
      var edge = x < 5 || y < 5 || x > MAP_W - 6 || y > MAP_H - 6;
      if (!edge && (W.tiles[idx(x, y)] !== 0 || nearHouse(x, y) || W.solid[idx(x, y)])) continue;
      if (W.solid[idx(x, y)]) continue;
      var pine = rand() < 0.45;
      var tree = R.makeSprite(pine ? "pinheiro" : "arvore", pine ? 128 : 112);
      var tp = R.iso(x + 0.5, y + 0.5); tree.position.set(tp.x, tp.y);
      tree.zIndex = (x + y) * 10 + 6;
      tree.scale.x *= (0.9 + rand() * 0.25) * (rand() < 0.5 ? 1 : -1);
      layer.addChild(tree); setSolid(x, y); placed++;
    }
    for (i = 0; i < 110; i++) {
      x = 2 + ((rand() * (MAP_W - 4)) | 0); y = 2 + ((rand() * (MAP_H - 4)) | 0);
      if (W.tiles[idx(x, y)] !== 0 || W.solid[idx(x, y)]) continue;
      var bush = R.makeSprite("mato", 40 + rand() * 16);
      var bp = R.iso(x + 0.5, y + 0.5); bush.position.set(bp.x, bp.y);
      bush.zIndex = (x + y) * 10 + 2; bush.alpha = 0.95;
      layer.addChild(bush);
    }
    var carSpots = [[35, 12], [36, 24], [35, 48], [36, 60], [12, 35], [24, 36], [48, 35], [60, 36], [35, 40]];
    carSpots.forEach(function (s, ci) {
      var car = R.makeSprite("carro", 118);
      var cp = R.iso(s[0] + 0.5, s[1] + 0.5); car.position.set(cp.x, cp.y);
      car.zIndex = (s[0] + s[1]) * 10 + 6;
      if (ci % 2) car.scale.x *= -1;
      car.tint = [0xffffff, 0xc9d4e0, 0xe0c9b8, 0xb8c9b0][ci % 4];
      layer.addChild(car);
      setSolid(s[0], s[1]); setSolid(s[0] + 1, s[1]); setSolid(s[0], s[1] + 1); setSolid(s[0] + 1, s[1] + 1);
    });
    for (i = 6; i < MAP_H - 4; i += 9) {
      [[33, i], [38, i + 4], [i, 33], [i + 4, 38]].forEach(function (s) {
        if (s[0] < 2 || s[1] < 2 || s[0] > MAP_W - 3 || s[1] > MAP_H - 3) return;
        var lamp = R.makeSprite("poste", 96);
        var lp = R.iso(s[0] + 0.5, s[1] + 0.5); lamp.position.set(lp.x, lp.y);
        lamp.zIndex = (s[0] + s[1]) * 10 + 6;
        layer.addChild(lamp); setSolid(s[0], s[1]);
        W.lamps.push({ x: s[0] + 0.5, y: s[1] + 0.5 });
      });
    }
    /* destaque do objeto interagível */
    var hl = new PIXI.Graphics();
    hl.ellipse(0, 0, 40, 17).stroke({ width: 3, color: 0xffd98f, alpha: 0.95 });
    hl.zIndex = 80000; hl.visible = false;
    layer.addChild(hl); W.highlight = hl;
    /* só desenha o que está na tela: essencial p/ 60 FPS no celular */
    layer.children.forEach(function (c) { if (c !== ground && c !== hl) c.cullable = true; });
    return W;
  }

  /* móveis de uma casa conforme o tema */
  function furnish(W, house, rand, setSolid) {
    var R = EM.Render, layer = R.R.world;
    var x0 = house.x + 1, y0 = house.y + 1, x1 = house.x + house.w - 2, y1 = house.y + house.h - 2;
    function solidRect(fx, fy, fw, fd) {
      for (var yy = fy; yy < fy + Math.ceil(fd); yy++)
        for (var xx = fx; xx < fx + Math.ceil(fw); xx++) setSolid(xx, yy);
    }
    function addFurniture(fx, fy, fw, fd, height, colors, detail) {
      var cont = new PIXI.Container();
      cont.addChild(R.box(fw, fd, height, colors));
      if (detail) detail(cont);
      var p = R.iso(fx, fy); cont.position.set(p.x, p.y);
      cont.zIndex = (fx + fw + fy + fd) * 10 + 3;
      layer.addChild(cont); solidRect(fx, fy, fw, fd);
      return cont;
    }
    function addContainer(fx, fy, fw, fd, height, colors, tipo, nome, detail) {
      var cont = addFurniture(fx, fy, fw, fd, height, colors, detail);
      W.containers.push({
        id: W.containers.length, x: fx + fw / 2, y: fy + fd / 2, tipo: tipo, nome: nome,
        house: house, searched: false, gfx: cont
      });
      return cont;
    }
    var madeira = { top: 0x9a7648, south: 0x7d5c36, east: 0x644628 };
    var madeiraEsc = { top: 0x77562f, south: 0x5f4426, east: 0x4c3519 };
    var branco = { top: 0xf2f0e8, south: 0xdcd9cc, east: 0xc2bfb0 };
    var rightX = house.partX + 1;
    function prateleiras(h) {
      return function (cont) {
        var g = new PIXI.Graphics();
        for (var s = 1; s <= 3; s++) {
          var yy = -h + s * (h / 3.4);
          g.moveTo(-44, yy + 22).lineTo(0, yy + 44).stroke({ width: 2.4, color: 0x000000, alpha: 0.28 });
        }
        cont.addChild(g);
      };
    }
    if (house.tema === "mercado") {
      addContainer(x0, y0, 3, 1, 52, madeira, "prateleira", "Prateleira de alimentos", prateleiras(52));
      addContainer(rightX, y0, 2, 1, 52, madeira, "prateleira", "Prateleira de bebidas", prateleiras(52));
      addContainer(x1, y0 + 1, 1, 2, 64, branco, "geladeira", "Geladeira do mercado");
      addContainer(x0 + 1, y1 - 1, 2, 1, 40, madeiraEsc, "caixa", "Caixas de estoque");
      addFurniture(rightX, y1 - 1, 2, 1, 34, madeiraEsc);
    } else if (house.tema === "clinica") {
      addContainer(x0, y0, 2, 1, 58, branco, "armario", "Armário de remédios", prateleiras(58));
      addContainer(x0 + 3, y0, 1, 1, 60, branco, "geladeira", "Geladeira da clínica");
      addFurniture(rightX + 1, y0, 1, 2, 22, { top: 0xe8ecec, south: 0xc9d2d2, east: 0xaebaba });
      W.beds.push({ x: rightX + 1.5, y: y0 + 1, house: house });
      addContainer(x0 + 1, y1 - 1, 2, 1, 44, madeira, "armario", "Armário de curativos");
      addFurniture(rightX, y1 - 1, 2, 1, 30, madeira);
    } else if (house.tema === "oficina") {
      addContainer(x0, y0, 2, 1, 46, madeiraEsc, "caixa", "Caixa de ferramentas");
      addContainer(rightX, y0, 2, 1, 52, { top: 0x8c4a3a, south: 0x74402f, east: 0x5c3224 }, "armario", "Armário da oficina", prateleiras(52));
      addContainer(x1, y0, 1, 1, 40, madeira, "caixa", "Caixote de peças");
      addFurniture(x0, y1 - 1, 3, 1, 34, madeiraEsc);
      var tambor = R.makeSprite("tambor", 58);
      var tp = R.iso(x1 + 0.5, y1 - 0.5); tambor.position.set(tp.x, tp.y);
      tambor.zIndex = (x1 + y1) * 10 + 3; layer.addChild(tambor); setSolid(x1, y1 - 1);
    } else if (house.tema === "policia") {
      addContainer(x0, y0, 2, 1, 58, { top: 0x5a6a72, south: 0x49575f, east: 0x39454c }, "armario", "Armário de armas", prateleiras(58));
      addContainer(x0 + 2, y0, 1, 1, 60, branco, "geladeira", "Geladeira do posto");
      addFurniture(x0, y1 - 1, 2, 1, 32, madeira);
      addContainer(x1, y0, 1, 2, 56, madeiraEsc, "armario", "Arquivo de documentos");
      addFurniture(rightX, y1 - 1, 2, 1, 30, { top: 0x6a7d5e, south: 0x57684d, east: 0x45523d });
    } else {
      var cama = addFurniture(x0, y0, 1, 2, 22, { top: 0x7d8aa8, south: 0x66738f, east: 0x525e76 }, function (cont) {
        var pillow = R.box(0.84, 0.5, 9, { top: 0xf4f1e6, south: 0xddd8c8, east: 0xc6c1ae });
        var pp = R.iso(0.08, 0.08); pillow.position.set(pp.x, pp.y - 22); cont.addChild(pillow);
        var blanket = R.box(0.94, 1.15, 7, { top: 0xa84a3c, south: 0x8c3d30, east: 0x703025 });
        var bp = R.iso(0.03, 0.8); blanket.position.set(bp.x, bp.y - 22); cont.addChild(blanket);
      });
      W.beds.push({ x: x0 + 0.5, y: y0 + 1, house: house, gfx: cama });
      addContainer(x0 + 1, y0, 2, 1, 62, madeiraEsc, "guardaroupa", "Guarda-roupa");
      var rightW = x1 - rightX + 1;
      addContainer(rightX, y0, rightW >= 3 ? 2 : 1, 1, 44, madeira, "armario", "Armário da cozinha");
      addContainer(x1, y0, 1, 1, 64, branco, "geladeira", "Geladeira");
      addFurniture(rightX, y1 - 1, rightW >= 3 ? 2 : 1, 1, 30, { top: 0x8a6a52, south: 0x71563f, east: 0x5a4430 });
      addFurniture(x0, y1 - 1, 2, 1, 28, madeira);
      if (rand() < 0.7) addContainer(x0 + 2, y1 - 1, 1, 1, 38, madeira, "caixa", "Caixa de papelão");
      addFurniture(x1, y1 - 1, 1, 1, 40, { top: 0x33383e, south: 0x272b30, east: 0x1d2024 }, function (cont) {
        var scr = new PIXI.Graphics();
        scr.poly([-32, -8, -8, 4, -8, 20, -32, 8]).fill({ color: 0x4a5a62, alpha: 0.95 });
        cont.addChild(scr);
      });
    }
  }

  /* loot por tipo de móvel; tema da casa muda as chances */
  function rollLoot(container) {
    var out = [], tema = container.house.tema, tipo = container.tipo;
    function add(item, q) { if (q > 0) out.push({ item: item, q: q }); }
    function chance(p) { return Math.random() < p; }
    if (tipo === "geladeira") {
      add("comida", 1 + (Math.random() * 3 | 0));
      if (chance(0.8)) add("agua", 1 + (Math.random() * 2 | 0));
      if (tema === "clinica" && chance(0.6)) add("kit", 1);
    } else if (tipo === "prateleira") {
      add("comida", 2 + (Math.random() * 3 | 0));
      if (chance(0.7)) add("agua", 1 + (Math.random() * 2 | 0));
      if (chance(0.35)) add("bandagem", 1);
    } else if (tipo === "guardaroupa") {
      if (chance(0.65)) add("bandagem", 1 + (Math.random() * 2 | 0));
      if (chance(0.3)) add("comida", 1);
      if (chance(0.18)) out.push({ arma: "pistola" });
    } else if (tipo === "caixa") {
      if (tema === "oficina") {
        if (chance(0.75)) out.push({ arma: "machado" });
        if (chance(0.6)) add("municao", 6);
      }
      if (chance(0.55)) add("comida", 1 + (Math.random() * 2 | 0));
      if (chance(0.4)) add("agua", 1);
      if (chance(0.3)) add("bandagem", 1);
    } else { /* armário */
      if (tema === "clinica") {
        add("bandagem", 1 + (Math.random() * 2 | 0));
        if (chance(0.65)) add("kit", 1);
      } else if (tema === "policia") {
        out.push({ arma: "pistola" });
        add("municao", 8 + (Math.random() * 8 | 0));
        if (chance(0.5)) add("bandagem", 1);
      } else if (tema === "oficina") {
        if (chance(0.6)) add("municao", 6);
        if (chance(0.5)) add("bandagem", 1);
      } else {
        if (chance(0.6)) add("comida", 1 + (Math.random() * 2 | 0));
        if (chance(0.45)) add("bandagem", 1);
        if (chance(0.35)) add("agua", 1);
        if (chance(0.16)) add("municao", 5);
      }
    }
    if (!out.length && chance(0.7)) add("comida", 1);
    return out;
  }

  /* ---- consultas / colisão ---- */
  function isSolidTile(W, tx, ty) {
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return true;
    if (W.solid[ty * MAP_W + tx]) return true;
    for (var i = 0; i < W.doors.length; i++) {
      var d = W.doors[i];
      if (!d.open && !d.broken && d.x === tx && d.y === ty) return true;
    }
    return false;
  }
  function circleHits(W, x, y, r) {
    var x0 = Math.floor(x - r), x1 = Math.floor(x + r), y0 = Math.floor(y - r), y1 = Math.floor(y + r);
    for (var ty = y0; ty <= y1; ty++) for (var tx = x0; tx <= x1; tx++) {
      if (!isSolidTile(W, tx, ty)) continue;
      var nx = Math.max(tx, Math.min(x, tx + 1)), ny = Math.max(ty, Math.min(y, ty + 1));
      if ((x - nx) * (x - nx) + (y - ny) * (y - ny) < r * r) return true;
    }
    return false;
  }
  function moveCircle(W, e, dx, dy) {
    var r = e.raio || 0.3, moved = false;
    if (dx && !circleHits(W, e.x + dx, e.y, r)) { e.x += dx; moved = true; }
    if (dy && !circleHits(W, e.x, e.y + dy, r)) { e.y += dy; moved = true; }
    e.x = Math.max(1.4, Math.min(MAP_W - 1.4, e.x));
    e.y = Math.max(1.4, Math.min(MAP_H - 1.4, e.y));
    return moved;
  }
  function lineOfSight(W, x1, y1, x2, y2) {
    var dist = Math.hypot(x2 - x1, y2 - y1), steps = Math.max(1, (dist * 3) | 0);
    for (var i = 1; i < steps; i++) {
      var t = i / steps, tx = Math.floor(x1 + (x2 - x1) * t), ty = Math.floor(y1 + (y2 - y1) * t);
      if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return false;
      if (W.walls[ty * MAP_W + tx]) return false;
      for (var j = 0; j < W.doors.length; j++) {
        var d = W.doors[j];
        if (!d.open && !d.broken && d.x === tx && d.y === ty) return false;
      }
    }
    return true;
  }
  function houseAt(W, x, y) {
    for (var i = 0; i < W.houses.length; i++) {
      var h = W.houses[i];
      if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) return h;
    }
    return null;
  }
  function zoneName(W, x, y) {
    var h = houseAt(W, x, y);
    if (h) return h.nome;
    var onV = x >= 33 && x <= 39, onH = y >= 33 && y <= 39;
    if (onV && onH) return "Cruzamento Central";
    if (onV) return "Rua das Flores";
    if (onH) return "Avenida Central";
    return "Bairro Jardim";
  }
  /* telhado some dentro da casa; paredes da frente transparentes */
  function updateHouseFade(W, px, py, dt) {
    var inside = houseAt(W, px, py);
    W.houses.forEach(function (h) {
      var target = (h === inside) ? 0 : 1;
      h.roofAlpha += (target - h.roofAlpha) * Math.min(1, dt * 9);
      if (Math.abs(h.roofAlpha - target) < 0.02) h.roofAlpha = target;
      h.roof.alpha = h.roofAlpha;
      h.roof.visible = h.roofAlpha > 0.02;
      var wallA = (h === inside) ? 0.16 : 1;
      h.frontWalls.forEach(function (g) { g.alpha += (wallA - g.alpha) * Math.min(1, dt * 9); });
      if (h.door) h.door.gfx.alpha = (h === inside) ? 0.35 : 1;
    });
    return inside;
  }
  function refreshDoor(door) {
    var panel = door.gfx.userData.panel;
    if (door.broken) { panel.alpha = 0.32; panel.rotation = 0.16; }
    else if (door.open) { panel.alpha = 0.14; panel.rotation = 0; }
    else { panel.alpha = 1; panel.rotation = 0; }
  }
  function nearestInteractable(W, px, py) {
    var best = null, bestD = 1.75;
    function consider(kind, obj, x, y, label) {
      var d = Math.hypot(x - px, y - py);
      if (d < bestD) { bestD = d; best = { kind: kind, obj: obj, x: x, y: y, label: label }; }
    }
    W.containers.forEach(function (c) {
      if (!c.searched) consider("container", c, c.x, c.y, "Vasculhar: " + c.nome);
    });
    W.doors.forEach(function (d) {
      if (!d.broken) consider("door", d, d.x + 0.5, d.y + 0.5, d.open ? "Fechar a porta" : "Abrir a porta");
    });
    W.beds.forEach(function (b) { consider("bed", b, b.x, b.y, "Dormir na cama"); });
    return best;
  }

  EM.Mundo = {
    MAP_W: MAP_W, MAP_H: MAP_H, generate: generate, rollLoot: rollLoot,
    isSolidTile: isSolidTile, moveCircle: moveCircle, lineOfSight: lineOfSight,
    houseAt: houseAt, zoneName: zoneName, updateHouseFade: updateHouseFade,
    refreshDoor: refreshDoor, nearestInteractable: nearestInteractable
  };
})();
