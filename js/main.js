/* Estrada Morta v21 — jogo novo do zero, inspirado nos clássicos de
   sobrevivência isométrica: cidade em tiles, casas exploráveis, loot,
   necessidades, dia/noite e zumbis que ouvem barulho.
   Motor: PixiJS v8.24.0 (WebGL). Módulos: render, mundo, personagem,
   zumbis, interface e som. */
(function () {
  "use strict";
  var SAVE_KEY = "estradaMortaV21";
  var G = {
    playing: false, paused: false, invOpen: false, time: 0,
    hour: 9, day: 1, darkness: 0, fps: 60,
    world: null, player: null, zombies: [], noiseEvents: [],
    input: { moveX: 0, moveY: 0, aimAngle: 0.5, aiming: false, attackHeld: false, sprint: false, crouch: false },
    playerScreen: null, zone: "", saveT: 0, clockT: 0, zoneT: 0,
    tutorialFlags: {}, lampGlows: [], lowFpsT: 0, qualityDropped: false, nightWarned: false
  };
  window.EM = window.EM || {};
  EM.Game = G;

  function darknessFor(hour) {
    var pts = [[0, 0.62], [5, 0.62], [7, 0.28], [8.5, 0], [17.5, 0], [19.5, 0.34], [21, 0.62], [24, 0.62]];
    for (var i = 1; i < pts.length; i++) {
      if (hour <= pts[i][0]) {
        var a = pts[i - 1], b = pts[i];
        var t = (hour - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * t;
      }
    }
    return 0.62;
  }
  G.tutorial = function (step) {
    if (G.tutorialFlags[step]) return;
    G.tutorialFlags[step] = true;
    if (step === "loot") EM.Interface.toast("Bom. Agora saia pela porta (E) e feche atrás de você. Zumbi não abre porta — mas arromba.", 5200);
    else if (step === "door") EM.Interface.toast("Explore as casas da rua. Mire com o mouse/joystick direito e ataque. Tiro faz muito barulho!", 5200);
    else if (step === "kill") EM.Interface.toast("Um a menos. Coma, beba e ache uma cama antes da noite cair.", 4600);
  };
  function buildLampGlows() {
    G.lampGlows.forEach(function (s) { EM.Render.R.fx.removeChild(s); s.destroy(); });
    G.lampGlows = [];
    G.world.lamps.forEach(function (lamp) {
      var s = new PIXI.Sprite(EM.Render.R.glowTex);
      s.anchor.set(0.5); s.blendMode = "add"; s.alpha = 0;
      s.width = 150; s.height = 150;
      var p = EM.Render.iso(lamp.x, lamp.y);
      s.position.set(p.x, p.y - 82); s.zIndex = 85000;
      EM.Render.R.fx.addChild(s);
      G.lampGlows.push(s);
    });
  }
  function resetWorld() {
    G.world = EM.Mundo.generate();
    G.zombies = []; G.noiseEvents = [];
    G.player = EM.Personagem.create(G);
    EM.Zumbis.populate(G, 44);
    buildLampGlows();
    G.zone = "";
    EM.Render.updateCamera(G.player.x, G.player.y, 1, true);
    EM.Mundo.updateHouseFade(G.world, G.player.x, G.player.y, 1);
    EM.Personagem.updateDisplay(G, 0);
  }
  G.startNew = function () {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* sem salvamento */ }
    G.hour = 9; G.day = 1; G.nightWarned = false; G.tutorialFlags = {};
    resetWorld();
    beginPlay();
    EM.Interface.toast("Você acorda em casa, só com um facão. Vasculhe os móveis com E (ou o botão de mão).", 5600);
    G.save(false);
  };
  G.startContinue = function () {
    var save = readSave();
    if (!save) { G.startNew(); return; }
    resetWorld();
    var p = G.player, s = save.player;
    p.x = s.x; p.y = s.y; p.hp = s.hp; p.food = s.food; p.water = s.water; p.energy = s.energy;
    p.weapon = s.weapon; p.owned = s.owned; p.ammoLoaded = s.ammoLoaded; p.inv = s.inv;
    p.flashlight = !!s.flashlight; p.kills = s.kills || 0; p.looted = s.looted || 0;
    EM.Personagem.setWeaponSprite(p);
    G.hour = save.hour; G.day = save.day;
    (save.searched || []).forEach(function (id) {
      var c = G.world.containers[id];
      if (c) { c.searched = true; c.gfx.alpha = 0.72; }
    });
    (save.doors || []).forEach(function (ds, i) {
      var d = G.world.doors[i];
      if (d) { d.open = !!ds.open; d.broken = !!ds.broken; d.hp = ds.hp; EM.Mundo.refreshDoor(d); }
    });
    G.tutorialFlags = { loot: true, door: true, kill: true };
    EM.Render.updateCamera(p.x, p.y, 1, true);
    EM.Mundo.updateHouseFade(G.world, p.x, p.y, 1);
    beginPlay();
    EM.Interface.toast("Bem-vindo de volta. Dia " + G.day + ".", 3600);
  };
  function beginPlay() {
    G.playing = true; G.paused = false; G.invOpen = false;
    EM.Interface.showGame();
    EM.Interface.refreshHud(G);
    EM.Interface.updateClock();
    EM.Som.unlock();
  }
  G.setPaused = function (on) {
    if (!G.playing) return;
    G.paused = on;
    EM.Interface.showPause(on);
    if (on) G.save(false);
  };
  G.sleep = function () {
    var p = G.player;
    var danger = G.zombies.some(function (z) {
      return !z.dead && z.state === "perseguir" && Math.hypot(z.x - p.x, z.y - p.y) < 6;
    });
    if (danger) { EM.Interface.toast("Não dá pra dormir com zumbi por perto!"); return; }
    G.paused = true;
    EM.Interface.sleepFade(true, "Dormindo…");
    setTimeout(function () {
      G.hour += 7;
      if (G.hour >= 24) { G.hour -= 24; G.day++; }
      p.energy = 100;
      p.hp = Math.min(100, p.hp + 18);
      p.food = Math.max(0, p.food - 17);
      p.water = Math.max(0, p.water - 21);
      G.nightWarned = G.hour > 18;
      EM.Interface.sleepFade(false);
      G.paused = false;
      EM.Interface.refreshHud(G);
      EM.Interface.toast("Você dormiu. Dia " + G.day + ", " +
        (Math.floor(G.hour) < 10 ? "0" : "") + Math.floor(G.hour) + ":00. Fome e sede apertam.", 4600);
      G.save(false);
    }, 1100);
  };
  G.onDeath = function (msg) {
    G.playing = false;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ok */ }
    EM.Interface.showEnd(msg + " A cidade continua lá fora, esperando o próximo.", {
      days: G.day, kills: G.player.kills, looted: G.player.looted
    });
  };
  function readSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      return s && s.v === 21 ? s : null;
    } catch (e) { return null; }
  }
  G.save = function (announce) {
    if (!G.playing || !G.player || G.player.dead) return;
    var p = G.player;
    var data = {
      v: 21, hour: G.hour, day: G.day,
      player: {
        x: p.x, y: p.y, hp: p.hp, food: p.food, water: p.water, energy: p.energy,
        weapon: p.weapon, owned: p.owned, ammoLoaded: p.ammoLoaded, inv: p.inv,
        flashlight: p.flashlight, kills: p.kills, looted: p.looted
      },
      searched: G.world.containers.filter(function (c) { return c.searched; })
        .map(function (c) { return c.id; }),
      doors: G.world.doors.map(function (d) { return { open: d.open, broken: d.broken, hp: d.hp }; })
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      if (announce) EM.Interface.toast("Progresso salvo.");
    } catch (e) {
      if (announce) EM.Interface.toast("Não consegui salvar neste aparelho.");
    }
  };

  function frame(ticker) {
    var dt = Math.min(0.05, ticker.deltaMS / 1000);
    if (dt <= 0) dt = 0.016;
    G.fps += ((1 / dt) - G.fps) * 0.05;
    G.time += dt;
    /* qualidade automática: se o celular sofrer, baixa a resolução */
    if (G.playing && !G.qualityDropped && G.time > 6) {
      if (G.fps < 42) { G.lowFpsT += dt; } else G.lowFpsT = 0;
      if (G.lowFpsT > 3.5) {
        G.qualityDropped = true;
        EM.Render.setResolution(1.15);
      }
    }
    if (!G.world) return;
    if (!G.playing) {
      /* fundo do menu: câmera passeando pela cidade */
      var cx = 36 + Math.cos(G.time * 0.045) * 11;
      var cy = 36 + Math.sin(G.time * 0.045) * 11;
      G.playerScreen = EM.Render.updateCamera(cx, cy, dt, false);
      G.darkness = darknessFor(10.5);
      EM.Render.updateLight(G.darkness, G.playerScreen, 0.6, false);
      EM.Render.updateFx(dt);
      return;
    }
    EM.Interface.pollInput();
    if (!G.paused && !G.invOpen) {
      /* relógio: 1 hora do jogo a cada 42s reais */
      G.hour += dt / 42;
      if (G.hour >= 24) { G.hour -= 24; G.day++; EM.Interface.toast("Dia " + G.day + ". Você ainda está vivo.", 4200); }
      if (G.hour > 18.4 && !G.nightWarned) {
        G.nightWarned = true;
        EM.Interface.toast("A noite está caindo. Ache uma casa, feche a porta e use a lanterna (F).", 5200);
      }
      if (G.hour < 12) G.nightWarned = false;
      EM.Personagem.update(G, dt);
      EM.Zumbis.update(G, dt);
      EM.Zumbis.trickle(G, dt);
      EM.Mundo.updateHouseFade(G.world, G.player.x, G.player.y, dt);
      /* interagível próximo + destaque */
      var target = G.player.dead ? null : EM.Mundo.nearestInteractable(G.world, G.player.x, G.player.y);
      EM.Interface.setInteract(target);
      var hl = G.world.highlight;
      if (target) {
        var hp2 = EM.Render.iso(target.x, target.y);
        hl.position.set(hp2.x, hp2.y);
        hl.visible = true;
        hl.alpha = 0.65 + Math.sin(G.time * 6) * 0.3;
      } else hl.visible = false;
      /* nome do lugar */
      G.zoneT -= dt;
      if (G.zoneT <= 0) {
        G.zoneT = 0.5;
        var zone = EM.Mundo.zoneName(G.world, G.player.x, G.player.y);
        if (zone !== G.zone) { G.zone = zone; EM.Interface.zoneToast(zone); }
      }
      /* salvamento automático */
      G.saveT -= dt;
      if (G.saveT <= 0) { G.saveT = 12; G.save(false); }
    }
    G.darkness = darknessFor(G.hour);
    G.playerScreen = EM.Render.updateCamera(G.player.x, G.player.y, dt, false);
    EM.Render.updateLight(G.darkness, G.playerScreen, G.input.aimAngle, G.player.flashlight);
    G.lampGlows.forEach(function (s) { s.alpha = G.darkness * 0.55; });
    EM.Render.updateFx(dt);
    G.clockT -= dt;
    if (G.clockT <= 0) {
      G.clockT = 0.25;
      EM.Interface.updateClock();
      EM.Interface.refreshHud(G);
    }
  }

  function boot() {
    if (!G.interfaceReady) { G.interfaceReady = true; EM.Interface.init(G); }
    EM.Interface.setLoad(0.05, "Carregando o motor gráfico…");
    if (typeof PIXI === "undefined" && !G.triedFallback) {
      /* CDN reserva, mesma versão travada */
      G.triedFallback = true;
      EM.Interface.setLoad(0.05, "Tentando o servidor reserva do motor gráfico…");
      var sc = document.createElement("script");
      sc.src = "https://unpkg.com/pixi.js@8.24.0/dist/pixi.min.js";
      sc.onload = boot;
      sc.onerror = function () {
        EM.Interface.setLoad(0, "Não consegui carregar o PixiJS. Confira a internet e recarregue a página.");
      };
      document.head.appendChild(sc);
      return;
    }
    if (typeof PIXI === "undefined") {
      EM.Interface.setLoad(0, "Não consegui carregar o PixiJS. Confira a internet e recarregue a página.");
      return;
    }
    EM.Render.init(function (p) {
      EM.Interface.setLoad(0.1 + p * 0.9, "Carregando imagens… " + Math.round(p * 100) + "%");
    }).then(function () {
      resetWorld();
      var save = readSave();
      var info = null;
      if (save) {
        info = "Continuar de onde parou: dia " + save.day + ", " +
          (Math.floor(save.hour) < 10 ? "0" : "") + Math.floor(save.hour) + ":00, " +
          (save.player.kills || 0) + " zumbis abatidos. Novo jogo apaga esse progresso.";
      }
      EM.Interface.setReady(!!save, info);
      EM.Render.R.app.ticker.add(frame);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) G.save(false);
      });
    }).catch(function (err) {
      EM.Interface.setLoad(0, "Erro ao iniciar o motor gráfico: " + (err && err.message ? err.message : err));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
