/* Estrada Morta v21 — interface: HUD, menus, mochila, teclado/mouse
   e controles de toque (dois joysticks + botões). */
(function () {
  "use strict";
  window.EM = window.EM || {};
  var G = null, els = {}, toastTimer = 0, zoneTimer = 0;
  var keys = {}, mouse = { x: 0, y: 0, down: false, right: false, seen: false };
  var stickL = { x: 0, y: 0, active: false }, stickR = { x: 0, y: 0, active: false };
  var runLock = false, crouchLock = false;

  function $(id) { return document.getElementById(id); }
  function init(game) {
    G = game;
    ["hud", "menu", "pause", "invModal", "end", "clockTxt", "dayTxt", "fpsTag", "toast",
     "zoneToast", "zoneName", "interactTip", "interactText", "weaponName", "ammoLine",
     "fillHp", "fillFood", "fillWater", "fillEnergy", "barHp", "barFood", "barWater", "barEnergy",
     "moodHurt", "moodFood", "moodWater", "moodTired", "nFood", "nWater", "nMed",
     "itemFood", "itemWater", "itemMed", "invBody", "hurtFlash", "sleepFade",
     "btnStart", "btnContinue", "loadTxt", "loadFill", "menuNote"].forEach(function (id) { els[id] = $(id); });
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) document.body.classList.add("touch");
    bindInput(); bindButtons();
  }
  function bindButtons() {
    els.btnStart.addEventListener("click", function () { EM.Som.unlock(); G.startNew(); });
    els.btnContinue.addEventListener("click", function () { EM.Som.unlock(); G.startContinue(); });
    $("btnResume").addEventListener("click", function () { G.setPaused(false); });
    $("btnSaveNow").addEventListener("click", function () { G.save(true); });
    $("btnRestart").addEventListener("click", function () { G.startNew(); });
    $("btnAgain").addEventListener("click", function () { G.startNew(); });
    $("btnCloseInv").addEventListener("click", function () { toggleInv(false); });
    $("btnInv").addEventListener("click", function () { toggleInv(); });
    $("btnPause").addEventListener("click", function () { G.setPaused(true); });
    $("btnSound").addEventListener("click", function () {
      var m = EM.Som.toggleMute();
      toast(m ? "Som desligado." : "Som ligado.");
    });
    els.itemFood.addEventListener("click", function () { EM.Personagem.useItem(G, "comida"); });
    els.itemWater.addEventListener("click", function () { EM.Personagem.useItem(G, "agua"); });
    els.itemMed.addEventListener("click", function () { EM.Personagem.useItem(G, "bandagem"); });
    $("tInteract").addEventListener("click", function () { EM.Personagem.interact(G); });
    $("tWeapon").addEventListener("click", function () { EM.Personagem.switchWeapon(G); });
    $("tLight").addEventListener("click", function () { toggleFlashlight(); });
    $("tRun").addEventListener("click", function () {
      runLock = !runLock;
      $("tRun").classList.toggle("hot", runLock);
      toast(runLock ? "Correndo (faz barulho!)." : "Andando.");
    });
  }
  function toggleFlashlight() {
    G.player.flashlight = !G.player.flashlight;
    EM.Som.click();
    toast(G.player.flashlight ? "Lanterna ligada." : "Lanterna desligada.");
  }
  function bindInput() {
    window.addEventListener("keydown", function (e) {
      var k = e.key.toLowerCase();
      keys[k] = true;
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].indexOf(k) >= 0) e.preventDefault();
      if (!G.playing || G.player.dead) return;
      if (k === "escape") {
        if (!els.invModal.classList.contains("hidden")) toggleInv(false);
        else G.setPaused(!G.paused);
        return;
      }
      if (G.paused) return;
      if (k === "e") EM.Personagem.interact(G);
      else if (k === "q") EM.Personagem.switchWeapon(G);
      else if (k === "r") EM.Personagem.reload(G);
      else if (k === "f") toggleFlashlight();
      else if (k === "i" || k === "tab") { e.preventDefault(); toggleInv(); }
      else if (k === "z") EM.Personagem.useItem(G, "comida");
      else if (k === "x") EM.Personagem.useItem(G, "agua");
      else if (k === "u") EM.Personagem.useItem(G, "bandagem");
      else if (k === "c") { crouchLock = !crouchLock; toast(crouchLock ? "Agachado: mais lento, menos visível." : "Em pé."); }
      else if (k === "m") toast(EM.Som.toggleMute() ? "Som desligado." : "Som ligado.");
    });
    window.addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
    window.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true; });
    window.addEventListener("mousedown", function (e) {
      EM.Som.unlock();
      if (e.target && e.target.closest && e.target.closest("button,.overlay,.stick")) return;
      if (e.button === 0) mouse.down = true;
      if (e.button === 2) mouse.right = true;
    });
    window.addEventListener("mouseup", function (e) {
      if (e.button === 0) mouse.down = false;
      if (e.button === 2) mouse.right = false;
    });
    window.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    bindStick($("stickL"), stickL);
    bindStick($("stickR"), stickR);
  }
  function bindStick(el, stick) {
    var nub = el.querySelector(".nub"), pid = null;
    function setFromEvent(e) {
      var r = el.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var max = r.width / 2 - 6, d = Math.hypot(dx, dy);
      if (d > max) { dx = dx / d * max; dy = dy / d * max; }
      stick.x = dx / max; stick.y = dy / max;
      nub.style.transform = "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px))";
    }
    el.addEventListener("pointerdown", function (e) {
      pid = e.pointerId; stick.active = true;
      el.setPointerCapture(pid); setFromEvent(e); e.preventDefault();
    });
    el.addEventListener("pointermove", function (e) { if (pid === e.pointerId) setFromEvent(e); });
    function end(e) {
      if (pid !== e.pointerId) return;
      pid = null; stick.active = false; stick.x = 0; stick.y = 0;
      nub.style.transform = "translate(-50%,-50%)";
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  /* preenche G.input a cada quadro */
  function pollInput() {
    var input = G.input;
    var mx = 0, my = 0;
    if (keys["w"] || keys["arrowup"]) my -= 1;
    if (keys["s"] || keys["arrowdown"]) my += 1;
    if (keys["a"] || keys["arrowleft"]) mx -= 1;
    if (keys["d"] || keys["arrowright"]) mx += 1;
    if (stickL.active && Math.hypot(stickL.x, stickL.y) > 0.14) { mx = stickL.x; my = stickL.y; }
    var ml = Math.hypot(mx, my);
    if (ml > 1) { mx /= ml; my /= ml; }
    input.moveX = mx; input.moveY = my;
    input.sprint = !!(keys["shift"] || runLock);
    input.crouch = crouchLock;
    var touchAim = stickR.active && Math.hypot(stickR.x, stickR.y) > 0.22;
    if (touchAim) {
      input.aimAngle = Math.atan2(stickR.y, stickR.x);
      input.aiming = true;
      input.attackHeld = Math.hypot(stickR.x, stickR.y) > 0.74;
    } else {
      if (mouse.seen && G.playerScreen) {
        input.aimAngle = Math.atan2(mouse.y - (G.playerScreen.y - 40), mouse.x - G.playerScreen.x);
      } else if (ml > 0.2) {
        input.aimAngle = Math.atan2(my, mx);
      }
      input.aiming = mouse.right || mouse.down || !!keys[" "];
      input.attackHeld = (mouse.down && G.playing && !G.paused) || !!keys[" "];
    }
  }
  function toast(msg, dur) {
    els.toast.textContent = msg;
    els.toast.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.style.opacity = "0"; }, dur || 3400);
  }
  function zoneToast(name) {
    els.zoneName.textContent = name;
    els.zoneToast.style.opacity = "1";
    clearTimeout(zoneTimer);
    zoneTimer = setTimeout(function () { els.zoneToast.style.opacity = "0"; }, 2600);
  }
  function hurtFlash() {
    els.hurtFlash.style.opacity = "1";
    setTimeout(function () { els.hurtFlash.style.opacity = "0"; }, 90);
  }
  function setBar(fill, bar, v) {
    fill.style.width = Math.max(0, Math.min(100, v)) + "%";
    bar.classList.toggle("low", v < 26);
  }
  function moodle(el, v, warnAt, badAt) {
    el.classList.toggle("on", v < warnAt);
    el.classList.toggle("warn", v < warnAt && v >= badAt);
    el.classList.toggle("bad", v < badAt);
  }
  function refreshHud() {
    if (!G || !G.player) return;
    var p = G.player;
    setBar(els.fillHp, els.barHp, p.hp);
    setBar(els.fillFood, els.barFood, p.food);
    setBar(els.fillWater, els.barWater, p.water);
    setBar(els.fillEnergy, els.barEnergy, p.energy);
    moodle(els.moodHurt, p.hp, 55, 28);
    moodle(els.moodFood, p.food, 38, 16);
    moodle(els.moodWater, p.water, 38, 16);
    moodle(els.moodTired, p.energy, 36, 15);
    els.weaponName.textContent = EM.Armas[p.weapon].nome;
    els.ammoLine.textContent = p.weapon === "pistola"
      ? (p.reloadT > 0 ? "Recarregando…" : p.ammoLoaded + " / " + p.inv.municao + " balas")
      : (p.crouch ? "Agachado" : "");
    els.nFood.textContent = p.inv.comida;
    els.nWater.textContent = p.inv.agua;
    els.nMed.textContent = p.inv.bandagem;
    els.itemFood.disabled = !p.inv.comida;
    els.itemWater.disabled = !p.inv.agua;
    els.itemMed.disabled = !p.inv.bandagem;
  }
  function updateClock() {
    var h = Math.floor(G.hour), m = Math.floor((G.hour - h) * 60);
    els.clockTxt.textContent = (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
    var part = h < 5 ? "madrugada" : h < 8 ? "amanhecer" : h < 12 ? "manhã"
             : h < 17 ? "tarde" : h < 20 ? "entardecer" : "noite";
    els.dayTxt.textContent = "Dia " + G.day + " · " + part;
    els.fpsTag.textContent = "FPS " + Math.round(G.fps);
    els.fpsTag.style.color = G.fps >= 50 ? "#9fd06a" : G.fps >= 32 ? "#ffb454" : "#ff7a5c";
  }
  function setInteract(target) {
    if (target) {
      els.interactText.textContent = target.label;
      els.interactTip.style.display = "block";
    } else {
      els.interactTip.style.display = "none";
    }
  }
  function toggleInv(force) {
    var open = force != null ? force : els.invModal.classList.contains("hidden");
    els.invModal.classList.toggle("hidden", !open);
    G.invOpen = open;
    if (open) renderInv();
  }
  function renderInv() {
    var p = G.player, html = "";
    html += '<div class="invHead">Armas (toque para equipar)</div><div class="invGrid">';
    ["facao", "machado", "pistola"].forEach(function (w) {
      var def = EM.Armas[w], owned = p.owned[w];
      html += '<button class="invCell' + (p.weapon === w ? " sel" : "") + '" data-weapon="' + w + '"' +
        (owned ? "" : " disabled") + '><span class="ic"><img src="assets/sprites/itens-' +
        (w === "facao" ? "facao" : w) + '.webp" alt=""></span><span class="nm">' + def.nome +
        '</span><span class="qt">' + (owned ? (p.weapon === w ? "Na mão" : "Equipar") : "Não achou ainda") +
        "</span></button>";
    });
    html += '</div><div class="invHead">Suprimentos (toque para usar)</div><div class="invGrid">';
    Object.keys(EM.Itens).forEach(function (key) {
      var def = EM.Itens[key], q = p.inv[key] || 0;
      html += '<button class="invCell" data-item="' + key + '"' + (q && def.uso ? "" : " disabled") +
        '><span class="ic"><img src="' + def.icone + '" alt=""></span><span class="nm">' + def.nome +
        '</span><span class="qt">x' + q + (def.uso && q ? " · " + def.uso : "") + "</span></button>";
    });
    html += "</div>";
    els.invBody.innerHTML = html;
    els.invBody.querySelectorAll("[data-weapon]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        p.weapon = btn.getAttribute("data-weapon");
        EM.Personagem.setWeaponSprite(p);
        EM.Som.click(); renderInv(); refreshHud();
      });
    });
    els.invBody.querySelectorAll("[data-item]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EM.Personagem.useItem(G, btn.getAttribute("data-item"));
        renderInv();
      });
    });
  }
  function setLoad(pct, txt) {
    els.loadFill.style.width = Math.round(pct * 100) + "%";
    if (txt) els.loadTxt.textContent = txt;
  }
  function setReady(hasSave, saveInfo) {
    els.btnStart.disabled = false;
    if (hasSave) {
      els.btnContinue.style.display = "";
      els.btnContinue.disabled = false;
      if (saveInfo) els.menuNote.textContent = saveInfo;
    }
    setLoad(1, "Motor pronto · PixiJS v8 · WebGL");
  }
  function showGame() {
    els.menu.classList.add("hidden");
    els.end.classList.add("hidden");
    els.pause.classList.add("hidden");
    els.invModal.classList.add("hidden");
    els.hud.classList.add("on");
    document.body.classList.add("playing");
  }
  function showPause(on) { els.pause.classList.toggle("hidden", !on); }
  function showEnd(msg, stats) {
    els.end.classList.remove("hidden");
    document.body.classList.remove("playing");
    $("endText").textContent = msg;
    $("stDays").textContent = stats.days;
    $("stKills").textContent = stats.kills;
    $("stLoot").textContent = stats.looted;
  }
  function sleepFade(on, txt) {
    if (txt) els.sleepFade.textContent = txt;
    els.sleepFade.classList.toggle("on", on);
  }
  EM.Interface = {
    init: init, pollInput: pollInput, toast: toast, zoneToast: zoneToast,
    hurtFlash: hurtFlash, refreshHud: refreshHud, updateClock: updateClock,
    setInteract: setInteract, toggleInv: toggleInv, setLoad: setLoad,
    setReady: setReady, showGame: showGame, showPause: showPause,
    showEnd: showEnd, sleepFade: sleepFade
  };
})();
