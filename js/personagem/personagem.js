/* Estrada Morta v21 — personagem: movimento isométrico, mira, combate
   corpo a corpo e tiro, necessidades (vida/fome/sede/sono/fôlego),
   mochila, armas e interação (vasculhar, porta, dormir). */
(function () {
  "use strict";
  window.EM = window.EM || {};
  var HEIGHT = 90;

  function create(G) {
    var R = EM.Render;
    var p = {
      x: G.world.spawn.x, y: G.world.spawn.y, raio: 0.3,
      hp: 100, food: 82, water: 78, energy: 90, stamina: 100,
      facing: 1, aimAngle: 0.5, aimWorld: { x: 1, y: 0 },
      weapon: "facao", owned: { facao: true },
      ammoLoaded: 0, inv: { comida: 1, agua: 1, bandagem: 1, kit: 0, municao: 0 },
      flashlight: false, crouch: false, moving: false, sprinting: false,
      walkPhase: 0, attackCd: 0, swingT: 1, reloadT: 0, hurtT: 0, dead: false,
      kills: 0, looted: 0, dist: 0
    };
    var cont = new PIXI.Container();
    cont.cullable = true;
    cont.addChild(R.shadow(26));
    p.sprite = R.makeSprite("jogador1", HEIGHT);
    p.baseScale = p.sprite.scale.x;
    cont.addChild(p.sprite);
    p.weaponSpr = new PIXI.Sprite(R.R.tex.facao);
    p.weaponSpr.anchor.set(0.28, 0.84);
    cont.addChild(p.weaponSpr);
    p.aimLine = new PIXI.Graphics();
    cont.addChild(p.aimLine);
    p.cont = cont;
    R.R.world.addChild(cont);
    setWeaponSprite(p);
    return p;
  }
  function setWeaponSprite(p) {
    var def = EM.Armas[p.weapon];
    p.weaponSpr.texture = EM.Render.R.tex[def.sprite];
    var sc = def.altura / p.weaponSpr.texture.height;
    p.weaponSpr.scale.set(sc);
  }
  function switchWeapon(G) {
    var p = G.player, order = ["facao", "machado", "pistola"].filter(function (w) { return p.owned[w]; });
    if (order.length < 2) { EM.Interface.toast("Você só tem o " + EM.Armas[p.weapon].nome + " por enquanto."); return; }
    var i = order.indexOf(p.weapon);
    p.weapon = order[(i + 1) % order.length];
    p.reloadT = 0;
    setWeaponSprite(p);
    EM.Som.click();
    EM.Interface.toast(EM.Armas[p.weapon].nome + " na mão.");
    EM.Interface.refreshHud(G);
  }
  function giveWeapon(G, w) {
    var p = G.player;
    if (p.owned[w]) {
      if (w === "pistola") { p.inv.municao += 6; return "Munição de pistola +6"; }
      return null;
    }
    p.owned[w] = true;
    if (w === "pistola") { p.ammoLoaded = 6; }
    p.weapon = w; setWeaponSprite(p);
    return "Pegou: " + EM.Armas[w].nome + "!";
  }
  function reload(G) {
    var p = G.player;
    if (p.weapon !== "pistola" || p.reloadT > 0) return;
    var def = EM.Armas.pistola;
    if (p.ammoLoaded >= def.pente) return;
    if (p.inv.municao <= 0) { EM.Interface.toast("Sem munição na mochila."); return; }
    p.reloadT = 1.15; EM.Som.reload();
  }
  function noise(G, radius) { G.noiseEvents.push({ x: G.player.x, y: G.player.y, r: radius }); }

  function attack(G) {
    var p = G.player, def = EM.Armas[p.weapon];
    if (p.attackCd > 0 || p.reloadT > 0 || p.dead) return;
    if (def.tipo === "melee") {
      if (p.stamina < 8) { EM.Interface.toast("Sem fôlego! Respire um pouco."); return; }
      p.stamina -= 11; p.attackCd = def.recarga; p.swingT = 0;
      EM.Som.swing(); noise(G, 2.2);
      var hitAny = false;
      G.zombies.forEach(function (z) {
        if (z.dead) return;
        var dx = z.x - p.x, dy = z.y - p.y, d = Math.hypot(dx, dy);
        if (d > def.alcance + z.raio) return;
        var dot = (dx * p.aimWorld.x + dy * p.aimWorld.y) / (d || 1);
        if (dot < 0.25 && d > 0.55) return;
        hitAny = true;
        EM.Zumbis.damage(G, z, def.dano * (0.85 + Math.random() * 0.4), p.aimWorld.x, p.aimWorld.y, 0.55);
      });
      if (hitAny) EM.Som.hitFlesh();
    } else {
      if (p.ammoLoaded <= 0) {
        EM.Som.dryFire(); p.attackCd = 0.3;
        if (p.inv.municao > 0) reload(G);
        else EM.Interface.toast("Pistola vazia e sem munição!");
        return;
      }
      p.ammoLoaded--; p.attackCd = def.recarga; p.swingT = 0;
      EM.Som.shot(); noise(G, 17); EM.Render.shake(3.2);
      var spread = (Math.random() - 0.5) * 0.045;
      var cos = Math.cos(spread), sin = Math.sin(spread);
      var dirX = p.aimWorld.x * cos - p.aimWorld.y * sin;
      var dirY = p.aimWorld.x * sin + p.aimWorld.y * cos;
      var hitZ = null, hitD = def.alcance;
      G.zombies.forEach(function (z) {
        if (z.dead) return;
        var dx = z.x - p.x, dy = z.y - p.y;
        var along = dx * dirX + dy * dirY;
        if (along < 0.3 || along > hitD) return;
        var perp = Math.abs(dx * dirY - dy * dirX);
        if (perp < 0.42 + z.raio * 0.5) { hitZ = z; hitD = along; }
      });
      var endD = hitD;
      for (var d = 0.4; d < hitD; d += 0.18) {
        var tx = Math.floor(p.x + dirX * d), ty = Math.floor(p.y + dirY * d);
        if (G.world.walls[ty * EM.Mundo.MAP_W + tx]) { endD = d; hitZ = null; break; }
      }
      var ex = p.x + dirX * endD, ey = p.y + dirY * endD;
      EM.Render.tracer(p.x, p.y, ex, ey);
      EM.Render.burst(p.x + dirX * 0.5, p.y + dirY * 0.5,
        { n: 5, color: 0xffc978, size: 13, speed: 36, life: 0.16, grav: 0, h: 54 });
      if (hitZ) {
        var crit = Math.random() < 0.22;
        EM.Zumbis.damage(G, hitZ, def.dano * (crit ? 1.9 : 1), dirX, dirY, 0.4, crit);
        EM.Som.hitFlesh();
      } else {
        EM.Render.burst(ex, ey, { n: 4, color: 0xcfc4a4, size: 7, speed: 42, life: 0.4, h: 40 });
      }
      EM.Interface.refreshHud(G);
    }
  }

  function update(G, dt) {
    var p = G.player, input = G.input;
    if (p.dead) return;
    p.attackCd = Math.max(0, p.attackCd - dt);
    p.hurtT = Math.max(0, p.hurtT - dt);
    if (p.swingT < 1) p.swingT = Math.min(1, p.swingT + dt * 4.2);
    if (p.reloadT > 0) {
      p.reloadT -= dt;
      if (p.reloadT <= 0) {
        var need = EM.Armas.pistola.pente - p.ammoLoaded;
        var take = Math.min(need, p.inv.municao);
        p.ammoLoaded += take; p.inv.municao -= take;
        EM.Interface.toast("Recarregado: " + p.ammoLoaded + " balas.");
        EM.Interface.refreshHud(G);
      }
    }
    /* mira */
    p.aimAngle = input.aimAngle;
    var aw = EM.Render.screenVecToWorld(Math.cos(input.aimAngle), Math.sin(input.aimAngle));
    var alen = Math.hypot(aw.x, aw.y) || 1;
    p.aimWorld = { x: aw.x / alen, y: aw.y / alen };
    /* movimento */
    var mx = input.moveX, my = input.moveY;
    var mlen = Math.hypot(mx, my);
    p.moving = mlen > 0.12;
    p.crouch = input.crouch;
    var wantSprint = input.sprint && p.moving && !input.aiming && !p.crouch && p.stamina > 2;
    p.sprinting = wantSprint;
    if (p.moving) {
      var speed = p.crouch ? 1.45 : input.aiming ? 1.75 : wantSprint ? 4.35 : 2.65;
      if (p.energy < 22) speed *= 0.82;
      if (p.hp < 30) speed *= 0.9;
      var wv = EM.Render.screenVecToWorld(mx / mlen, my / mlen);
      var wl = Math.hypot(wv.x, wv.y) || 1;
      var step = speed * dt * Math.min(1, mlen);
      var ox = p.x, oy = p.y;
      EM.Mundo.moveCircle(G.world, p, wv.x / wl * step, wv.y / wl * step);
      var moved = Math.hypot(p.x - ox, p.y - oy);
      p.dist += moved;
      p.walkPhase += dt * (wantSprint ? 11.5 : 8.2) * (moved > 0.001 ? 1 : 0.25);
      if (wantSprint) {
        p.stamina = Math.max(0, p.stamina - dt * 17);
        p.noiseT = (p.noiseT || 0) - dt;
        if (p.noiseT <= 0) { p.noiseT = 0.55; noise(G, 4.6); }
      }
    }
    if (!wantSprint) p.stamina = Math.min(100, p.stamina + dt * (p.moving ? 7 : 14));
    /* direção do corpo */
    if (input.aiming || input.attackHeld) {
      if (Math.abs(Math.cos(p.aimAngle)) > 0.18) p.facing = Math.cos(p.aimAngle) > 0 ? 1 : -1;
    } else if (p.moving && Math.abs(mx) > 0.18) {
      p.facing = mx > 0 ? 1 : -1;
    }
    if (input.attackHeld) attack(G);
    /* necessidades */
    var rate = dt / 60;
    p.food = Math.max(0, p.food - rate * 7.5);
    p.water = Math.max(0, p.water - rate * 10);
    p.energy = Math.max(0, p.energy - rate * 6.2);
    if (p.food <= 0 || p.water <= 0) p.hp -= dt * 0.55;
    else if (p.food > 55 && p.water > 55 && p.hp < 100) p.hp = Math.min(100, p.hp + dt * 0.35);
    if (p.hp <= 0) { p.hp = 0; die(G, p.water <= 0 ? "Você morreu de sede." : "Você morreu de fome."); }
    updateDisplay(G, dt);
  }

  function updateDisplay(G, dt) {
    var p = G.player, R = EM.Render;
    var pos = R.iso(p.x, p.y);
    var bob = p.moving ? Math.abs(Math.sin(p.walkPhase)) * 3.2 : Math.sin(G.time * 2.1) * 0.8;
    p.cont.position.set(pos.x, pos.y);
    p.cont.zIndex = (p.x + p.y) * 10 + 5;
    /* ciclo 1-2-4-2: o frame 4 da folha olha para a esquerda, então entra
       espelhado para virar a passada oposta (sem mancar nem virar) */
    var frames = ["jogador1", "jogador2", "jogador4", "jogador2"];
    var frame = p.moving ? frames[((p.walkPhase / Math.PI * 2) | 0) % 4] : "jogador1";
    if (p.sprite.texture !== R.R.tex[frame]) p.sprite.texture = R.R.tex[frame];
    var flip = frame === "jogador4" ? -1 : 1;
    p.sprite.scale.set(p.baseScale * p.facing * flip, p.baseScale * (p.crouch ? 0.86 : 1));
    p.sprite.position.y = -bob;
    p.sprite.tint = p.hurtT > 0 ? 0xff9a8a : 0xffffff;
    /* arma na mão: gira com a mira, balança no golpe */
    var aiming = G.input.aiming || G.input.attackHeld || p.swingT < 1;
    var handX = p.facing * 15, handY = -47 - bob * 0.6 + (p.crouch ? 9 : 0);
    if (aiming) {
      handX += Math.cos(p.aimAngle) * 13;
      handY += Math.sin(p.aimAngle) * 9;
    }
    p.weaponSpr.position.set(handX, handY);
    var rest = p.facing > 0 ? 0.85 : Math.PI - 0.85;
    var rot = aiming ? p.aimAngle + 0.72 : rest;
    if (p.swingT < 1 && EM.Armas[p.weapon].tipo === "melee") {
      rot += -1.5 + p.swingT * 2.3;
    }
    p.weaponSpr.rotation = rot;
    p.weaponSpr.scale.x = Math.abs(p.weaponSpr.scale.x) * (p.facing > 0 ? 1 : -1);
    /* linha de mira discreta */
    p.aimLine.clear();
    if (G.input.aiming && !p.dead) {
      var lx = handX + Math.cos(p.aimAngle) * 52, ly = handY + Math.sin(p.aimAngle) * 52;
      p.aimLine.moveTo(handX, handY).lineTo(lx, ly)
        .stroke({ width: 2, color: 0xffd98f, alpha: 0.4 });
      p.aimLine.circle(lx, ly, 4).stroke({ width: 2, color: 0xffd98f, alpha: 0.75 });
    }
  }

  function damage(G, amt, fromX, fromY) {
    var p = G.player;
    if (p.dead || p.hurtT > 0.25) return;
    p.hp -= amt; p.hurtT = 0.55;
    EM.Som.hurt(); EM.Render.shake(4.5);
    EM.Render.burst(p.x, p.y, { n: 7, color: 0x9e2b1e, size: 9, speed: 55, life: 0.5, h: 52 });
    if (fromX != null) {
      var dx = p.x - fromX, dy = p.y - fromY, d = Math.hypot(dx, dy) || 1;
      EM.Mundo.moveCircle(G.world, p, dx / d * 0.34, dy / d * 0.34);
    }
    EM.Interface.hurtFlash();
    EM.Interface.refreshHud(G);
    if (p.hp <= 0) { p.hp = 0; die(G, "Os mortos te pegaram."); }
  }
  function die(G, msg) {
    var p = G.player;
    if (p.dead) return;
    p.dead = true;
    p.cont.rotation = p.facing * 1.35;
    p.weaponSpr.visible = false; p.aimLine.clear();
    EM.Som.zombieDie();
    setTimeout(function () { G.onDeath(msg); }, 900);
  }
  function useItem(G, item) {
    var p = G.player;
    if (!p.inv[item]) return false;
    if (item === "comida") {
      if (p.food > 96) { EM.Interface.toast("Você está de barriga cheia."); return false; }
      p.food = Math.min(100, p.food + 46); EM.Som.eat();
      EM.Interface.toast("Comeu. Fome aliviada.");
    } else if (item === "agua") {
      if (p.water > 96) { EM.Interface.toast("Você não está com sede."); return false; }
      p.water = Math.min(100, p.water + 52); EM.Som.drink();
      EM.Interface.toast("Bebeu água. Sede aliviada.");
    } else if (item === "bandagem") {
      if (p.hp > 96) { EM.Interface.toast("Você está bem, guarde a bandagem."); return false; }
      p.hp = Math.min(100, p.hp + 26); EM.Som.heal();
      EM.Interface.toast("Bandagem aplicada. +26 de vida.");
    } else if (item === "kit") {
      if (p.hp > 92) { EM.Interface.toast("Guarde o kit para uma emergência."); return false; }
      p.hp = Math.min(100, p.hp + 65); EM.Som.heal();
      EM.Interface.toast("Kit médico usado. +65 de vida.");
    } else return false;
    p.inv[item]--;
    EM.Interface.refreshHud(G);
    return true;
  }
  /* interação: vasculhar, porta, dormir */
  function interact(G) {
    var p = G.player;
    var target = EM.Mundo.nearestInteractable(G.world, p.x, p.y);
    if (!target) return;
    if (target.kind === "container") {
      var c = target.obj;
      c.searched = true; p.looted++;
      c.gfx.alpha = 0.72;
      EM.Som.search();
      var loot = EM.Mundo.rollLoot(c), msgs = [];
      loot.forEach(function (l) {
        if (l.arma) { var m = giveWeapon(G, l.arma); if (m) msgs.push(m); }
        else { p.inv[l.item] = (p.inv[l.item] || 0) + l.q; msgs.push(EM.Itens[l.item].nome + " +" + l.q); }
      });
      EM.Som.pickup();
      EM.Interface.toast(msgs.length ? c.nome + ": " + msgs.join(" · ") : c.nome + ": nada de útil.");
      EM.Render.floater(c.x, c.y, msgs.length ? "+" + msgs.length + " itens" : "vazio", 0xa8e063);
      EM.Interface.refreshHud(G);
      G.tutorial("loot");
    } else if (target.kind === "door") {
      var d = target.obj;
      d.open = !d.open;
      EM.Mundo.refreshDoor(d);
      EM.Som.door();
      EM.Interface.toast(d.open ? "Porta aberta." : "Porta fechada. Mais seguro assim.");
      G.tutorial("door");
    } else if (target.kind === "bed") {
      G.sleep();
    }
  }

  EM.Personagem = {
    create: create, update: update, damage: damage, useItem: useItem,
    interact: interact, switchWeapon: switchWeapon, reload: reload,
    giveWeapon: giveWeapon, setWeaponSprite: setWeaponSprite, updateDisplay: updateDisplay
  };
})();
