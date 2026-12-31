/* Estrada Morta v21 — som sintetizado (WebAudio), sem arquivos. */
(function () {
  "use strict";
  var ctx = null, master = null, muted = false;
  function ensure() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
      return true;
    } catch (e) { return false; }
  }
  function tone(freq, dur, type, vol, slideTo) {
    if (muted || !ensure()) return;
    var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(vol || 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, filterFreq, type) {
    if (muted || !ensure()) return;
    var t = ctx.currentTime, len = Math.max(1, (ctx.sampleRate * dur) | 0);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = type || "lowpass"; f.frequency.value = filterFreq || 1200;
    var g = ctx.createGain(); g.gain.setValueAtTime(vol || 0.3, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  }
  window.EM = window.EM || {};
  EM.Som = {
    unlock: ensure,
    toggleMute: function () { muted = !muted; return muted; },
    isMuted: function () { return muted; },
    swing: function () { noise(0.13, 0.10, 2600, "bandpass"); },
    hitFlesh: function () { noise(0.12, 0.28, 700); tone(90, 0.12, "sine", 0.22, 45); },
    shot: function () { noise(0.22, 0.5, 3200); tone(150, 0.16, "square", 0.12, 50); },
    dryFire: function () { tone(900, 0.05, "square", 0.06, 500); },
    reload: function () { tone(420, 0.06, "square", 0.08); setTimeout(function () { tone(640, 0.06, "square", 0.09); }, 260); },
    pickup: function () { tone(620, 0.09, "sine", 0.14); setTimeout(function () { tone(930, 0.11, "sine", 0.12); }, 70); },
    eat: function () { noise(0.16, 0.14, 900); },
    drink: function () { tone(300, 0.22, "sine", 0.1, 520); },
    heal: function () { tone(520, 0.16, "sine", 0.12); setTimeout(function () { tone(780, 0.2, "sine", 0.1); }, 120); },
    door: function () { noise(0.28, 0.12, 500); tone(140, 0.25, "sawtooth", 0.04, 90); },
    doorBreak: function () { noise(0.4, 0.42, 900); tone(80, 0.3, "sine", 0.3, 40); },
    zombieGroan: function (vol) { tone(85 + Math.random() * 40, 0.7, "sawtooth", vol || 0.05, 55); },
    zombieDie: function () { tone(160, 0.5, "sawtooth", 0.1, 40); noise(0.3, 0.16, 600); },
    hurt: function () { tone(220, 0.18, "square", 0.14, 120); },
    search: function () { noise(0.35, 0.07, 1500, "bandpass"); },
    click: function () { tone(700, 0.05, "sine", 0.08); }
  };
})();
