/* Estrada Morta v21 — zumbis: vagam, enxergam, ouvem barulho, perseguem,
   se separam para não empilhar, atacam e arrombam portas fechadas. */
(function () {
  "use strict";
  window.EM = window.EM || {};
  var TYPES = {
    comum:      { sprite: "zumbi",       altura: 86,  hp: 72,  speed: 1.28, dano: 9,  tint: 0xffffff },
    corredor:   { sprite: "corredor",    altura: 84,  hp: 46,  speed: 2.25, dano: 7,  tint: 0xffffff },
    brutamontes:{ sprite: "brutamontes", altura: 112, hp: 240, speed: 0.78, dano: 18, tint: 0xffffff }
  };
  function spawnOne(G, x, y, type) {
    var R = EM.Render, def = TYPES[type];
    var z = {
      x: x, y: y, raio: type === "brutamontes" ? 0.42 : 0.3, type: type,
      hp: def.hp, maxHp: def.hp, speed: def.speed * (0.85 + Math.random() * 0.35),
      dano: def.dano, dead: false, state: "vagar",
      tx: x, ty: y, wanderT: Math.random() * 4, attackCd: 0, hurtT: 0,
      facing: 1, phase: Math.random() * 10, stuckT: 0, lastX: x, lastY: y,
      doorCd: 0, groanT: 4 + Math.random() * 14, alertT: 0
    };
    var cont = new PIXI.Container();
    cont.cullable = true;
    cont.addChild(R.shadow(type === "brutamontes" ? 34 : 24));
    z.sprite = R.makeSprite(def.sprite, def.altura);
    z.baseScale = z.sprite.scale.x;
    cont.addChild(z.sprite);
    z.cont = cont;
    R.R.world.addChild(cont);
    G.zombies.push(z);
    return z;
  }
  function randomSpot(G, minPlayerDist) {
    var W = G.world;
    for (var tries = 0; tries < 60; tries++) {
      var x = 3 + Math.random() * (EM.Mundo.MAP_W - 6);
      var y = 3 + Math.random() * (EM.Mundo.MAP_H - 6);
      if (EM.Mundo.isSolidTile(W, x | 0, y | 0)) continue;
      if (Math.hypot(x - G.player.x, y - G.player.y) < minPlayerDist) continue;
      return { x: x, y: y };
    }
    return null;
  }
  function populate(G, count) {
    for (var i = 0; i < count; i++) {
      var s = randomSpot(G, 13);
      if (!s) continue;
      var roll = Math.random();
      var type = roll < 0.68 ? "comum" : roll < 0.9 ? "corredor" : "brutamontes";
      spawnOne(G, s.x, s.y, type);
    }
    /* alguns dentro de casas (menos na casa inicial) */
    G.world.houses.forEach(function (h, hi) {
      if (hi === 0 || Math.random() > 0.45) return;
      var x = h.x + 1.5 + Math.random() * (h.w - 3);
      var y = h.y + 1.5 + Math.random() * (h.h - 3);
      if (!EM.Mundo.isSolidTile(G.world, x | 0, y | 0)) spawnOne(G, x, y, "comum");
    });
  }
  function damage(G, z, amt, dirX, dirY, knock, crit) {
    if (z.dead) return;
    z.hp -= amt; z.hurtT = 0.22; z.state = "perseguir"; z.alertT = 6;
    z.tx = G.player.x; z.ty = G.player.y;
    if (dirX != null) EM.Mundo.moveCircle(G.world, z, dirX * (knock || 0.4), dirY * (knock || 0.4));
    EM.Render.burst(z.x, z.y, { n: 8, color: 0x7d1f16, size: 9, speed: 62, life: 0.55, h: 54 });
    EM.Render.floater(z.x, z.y, (crit ? "CRÍTICO " : "") + Math.round(amt), crit ? 0xffb454 : 0xf2ead8);
    if (z.hp <= 0) {
      z.dead = true; G.player.kills++;
      EM.Som.zombieDie();
      z.cont.rotation = (Math.random() < 0.5 ? 1 : -1) * (1.25 + Math.random() * 0.3);
      z.sprite.tint = 0x9a958c;
      z.cont.alpha = 0.82;
      z.cont.zIndex = (z.x + z.y) * 10 + 1;
      EM.Render.burst(z.x, z.y, { n: 14, color: 0x6e1a12, size: 11, speed: 70, life: 0.7, h: 30 });
      G.tutorial("kill");
    }
  }
  function update(G, dt) {
    var p = G.player, W = G.world;
    var night = G.darkness > 0.35;
    /* barulhos recentes atraem quem estiver no raio */
    G.zombies.forEach(function (z) {
      if (z.dead) return;
      z.attackCd = Math.max(0, z.attackCd - dt);
      z.hurtT = Math.max(0, z.hurtT - dt);
      z.doorCd = Math.max(0, z.doorCd - dt);
      z.alertT = Math.max(0, z.alertT - dt);
      var dx = p.x - z.x, dy = p.y - z.y, distP = Math.hypot(dx, dy);
      /* percepção */
      var sight = night ? 4.6 : 7.2;
      if (p.crouch) sight *= 0.55;
      if (p.flashlight && night) sight *= 1.45;
      var sees = !p.dead && distP < sight && EM.Mundo.lineOfSight(W, z.x, z.y, p.x, p.y);
      if (sees) { z.state = "perseguir"; z.tx = p.x; z.ty = p.y; z.alertT = 5; }
      else if (z.state === "perseguir" && z.alertT <= 0) z.state = "investigar";
      G.noiseEvents.forEach(function (n) {
        if (Math.hypot(n.x - z.x, n.y - z.y) < n.r) {
          if (z.state !== "perseguir") z.state = "investigar";
          z.tx = n.x; z.ty = n.y; z.alertT = Math.max(z.alertT, 4);
        }
      });
      /* gemido ocasional quando perto */
      z.groanT -= dt;
      if (z.groanT <= 0) {
        z.groanT = 7 + Math.random() * 16;
        if (distP < 11) EM.Som.zombieGroan(0.028 + 0.05 * (1 - distP / 11));
      }
      /* destino conforme o estado */
      var speedMul = 1, destX = null, destY = null;
      if (z.state === "perseguir") { destX = p.x; destY = p.y; }
      else if (z.state === "investigar") {
        destX = z.tx; destY = z.ty; speedMul = 0.72;
        if (Math.hypot(destX - z.x, destY - z.y) < 0.7) z.state = "vagar";
      } else {
        z.wanderT -= dt;
        if (z.wanderT <= 0) {
          z.wanderT = 3 + Math.random() * 5;
          z.tx = z.x + (Math.random() * 10 - 5);
          z.ty = z.y + (Math.random() * 10 - 5);
        }
        destX = z.tx; destY = z.ty; speedMul = 0.34;
      }
      /* ataque ao jogador */
      if (!p.dead && distP < 0.82 + z.raio && z.attackCd <= 0) {
        z.attackCd = 1.05;
        z.lungeT = 0.28;
        EM.Personagem.damage(G, z.dano * (0.8 + Math.random() * 0.5), z.x, z.y);
      }
      /* movimento com separação (não empilha) */
      if (destX != null && distP > 0.55) {
        var vx = destX - z.x, vy = destY - z.y, vl = Math.hypot(vx, vy) || 1;
        vx /= vl; vy /= vl;
        var sepX = 0, sepY = 0;
        G.zombies.forEach(function (o) {
          if (o === z || o.dead) return;
          var ox = z.x - o.x, oy = z.y - o.y, od = Math.hypot(ox, oy);
          if (od > 0.001 && od < 0.85) { sepX += ox / od * (0.85 - od); sepY += oy / od * (0.85 - od); }
        });
        vx += sepX * 1.6; vy += sepY * 1.6;
        /* desvio lateral quando travado num carro/parede */
        if (z.sideT > 0) {
          z.sideT -= dt;
          var px2 = -vy * z.sideDir, py2 = vx * z.sideDir;
          vx = px2; vy = py2;
        }
        var vl2 = Math.hypot(vx, vy) || 1;
        var step = z.speed * speedMul * dt;
        var moved = EM.Mundo.moveCircle(W, z, vx / vl2 * step, vy / vl2 * step);
        z.phase += dt * (z.state === "perseguir" ? 7.5 : 4.5);
        var screenDx = (vx - vy);
        if (Math.abs(screenDx) > 0.15) z.facing = screenDx > 0 ? 1 : -1;
        /* travado: desvia; se for porta fechada perseguindo, arromba */
        z.stuckT = moved ? 0 : z.stuckT + dt;
        z.progressT = (z.progressT || 0) + dt;
        if (z.progressT > 0.55) {
          var progressed = Math.hypot(z.x - z.lastX, z.y - z.lastY);
          if (progressed < 0.24 && z.state === "perseguir" && z.sideT <= 0) {
            z.sideT = 0.8;
            z.sideDir = -(z.sideDir || (Math.random() < 0.5 ? 1 : -1));
          }
          z.lastX = z.x; z.lastY = z.y; z.progressT = 0;
        }
        if (z.stuckT > 0.35 && z.state === "perseguir" && z.doorCd <= 0) {
          var door = null;
          W.doors.forEach(function (d) {
            if (!d.open && !d.broken && Math.hypot(d.x + 0.5 - z.x, d.y + 0.5 - z.y) < 1.35) door = d;
          });
          if (door) {
            z.doorCd = 0.9; z.lungeT = 0.28; z.alertT = 6; z.sideT = 0;
            G.noiseEvents.push({ x: door.x + 0.5, y: door.y + 0.5, r: 6 });
            door.hp -= z.type === "brutamontes" ? 34 : 15;
            EM.Render.shake(2.4); EM.Som.hitFlesh();
            EM.Render.burst(door.x + 0.5, door.y + 0.5, { n: 6, color: 0x9a7648, size: 8, speed: 55, life: 0.45, h: 40 });
            if (door.hp <= 0) {
              door.broken = true; door.open = true;
              EM.Mundo.refreshDoor(door);
              EM.Som.doorBreak();
              EM.Interface.toast("Um zumbi arrombou a porta!");
            } else {
              EM.Interface.toast("Estão batendo na porta…");
            }
          }
        }
      }
      /* visual */
      var pos = EM.Render.iso(z.x, z.y);
      var sway = Math.sin(z.phase) * 0.045;
      var bob = Math.abs(Math.sin(z.phase)) * 2.4;
      z.cont.position.set(pos.x, pos.y);
      if (!z.dead) {
        z.cont.zIndex = (z.x + z.y) * 10 + 5;
        z.sprite.scale.set(z.baseScale * z.facing, z.baseScale);
        z.sprite.rotation = sway + (z.lungeT > 0 ? z.facing * 0.16 : 0);
        z.sprite.position.y = -bob;
        z.sprite.tint = z.hurtT > 0 ? 0xff8a76 : 0xffffff;
      }
      z.lungeT = Math.max(0, (z.lungeT || 0) - dt);
    });
    G.noiseEvents.length = 0;
  }
  /* reposição lenta longe do jogador, mais à noite */
  function trickle(G, dt) {
    G.spawnT = (G.spawnT || 0) - dt;
    if (G.spawnT > 0) return;
    G.spawnT = G.darkness > 0.35 ? 14 : 26;
    var alive = G.zombies.filter(function (z) { return !z.dead; }).length;
    var cap = 46 + G.day * 4;
    if (alive >= cap) return;
    var s = randomSpot(G, 17);
    if (s) spawnOne(G, s.x, s.y, Math.random() < 0.22 ? "corredor" : "comum");
  }
  EM.Zumbis = { populate: populate, spawnOne: spawnOne, damage: damage, update: update, trickle: trickle };
})();
