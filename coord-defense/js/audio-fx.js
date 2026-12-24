/*
 * [레고 조각 7] js/audio-fx.js — 자체 합성 효과음 (외부 음원 0개)
 * 입력: event-bus 이벤트 (puzzle:cleared, defense:summoned, defense:merged, boss:appeared, skill:picked, rpg:progress, nuke:warning, nuke:impact, wave:cleared, game:over)
 * 출력: Web Audio API 합성음 출력 (Node 환경에서는 안전하게 무음 처리)
 * 켜고 끄기: bus.setEnabled('audio', false) 또는 음소거 버튼
 */
(function (root) {
  'use strict';

  function createAudioFx(options) {
    var opts = options || {};
    var bus = opts.bus;
    var ctx = null;
    var lastPlayed = [];
    var volume = typeof opts.volume === 'number' ? Math.max(0, Math.min(1, opts.volume)) : 0.8;

    function getAudioContext() {
      if (ctx) return ctx;
      var Ctor = root.AudioContext || root.webkitAudioContext;
      if (!Ctor) return null;
      try {
        ctx = new Ctor();
      } catch (_) {
        ctx = null;
      }
      return ctx;
    }

    function playTone(freq, duration, type, gainVal, delaySec) {
      if (bus && !bus.isEnabled('audio')) return false;
      lastPlayed.push({ freq: freq, duration: duration, type: type || 'sine' });
      if (lastPlayed.length > 30) lastPlayed.shift();

      var ac = getAudioContext();
      if (!ac) return false;
      if (ac.state === 'suspended' && ac.resume) {
        try { ac.resume(); } catch (_) {}
      }

      try {
        var now = ac.currentTime + (delaySec || 0);
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        var gv = Math.max(0.0001, (gainVal || 0.08) * volume);
        gain.gain.setValueAtTime(gv, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
        return true;
      } catch (_) {
        return false;
      }
    }

    function playEventSound(name, payload) {
      if (bus && !bus.isEnabled('audio')) return;
      if (name === 'puzzle:cleared') {
        if (payload && (payload.isSword || payload.type === 4)) {
          playTone(880, 0.06, 'sawtooth', 0.07, 0);
          playTone(330, 0.1, 'triangle', 0.08, 0.04);
        } else {
          playTone(523.25, 0.09, 'triangle', 0.08, 0);
          playTone(659.25, 0.12, 'triangle', 0.08, 0.06);
        }
      } else if (name === 'defense:summoned') {
        var tier = payload && payload.unit ? payload.unit.tier : 1;
        playTone(440, 0.08, 'sine', 0.07, 0);
        // 희귀·전설이 나오면 음이 더 올라간다
        for (var i = 1; i < tier; i++) { playTone(440 + i * 220, 0.12, 'triangle', 0.08, i * 0.08); playTone(554 + i * 277, 0.16, 'triangle', 0.07, 0.05 + i * 0.09); }
      } else if (name === 'boss:appeared') {
        playTone(146.83, 0.25, 'sawtooth', 0.08, 0);
        playTone(110, 0.4, 'sawtooth', 0.09, 0.22);
      } else if (name === 'skill:picked') {
        playTone(659.25, 0.09, 'triangle', 0.08, 0);
        playTone(987.77, 0.16, 'triangle', 0.08, 0.08);
      } else if (name === 'rpg:progress') {
        if (!payload || payload.level <= payload.before) return;
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k) { playTone(f, 0.14, 'triangle', 0.08, 0.5 + k * 0.1); });
      } else if (name === 'defense:merged') {
        playTone(523.25, 0.09, 'square', 0.05, 0);
        playTone(783.99, 0.14, 'triangle', 0.08, 0.07);
      } else if (name === 'nuke:warning') {
        playTone(880, 0.1, 'sawtooth', 0.04, 0);
      } else if (name === 'nuke:impact') {
        playTone(110, 0.28, 'sawtooth', 0.1, 0);
      } else if (name === 'wave:cleared') {
        playTone(587.33, 0.1, 'triangle', 0.07, 0);
        playTone(880, 0.18, 'triangle', 0.08, 0.09);
      } else if (name === 'game:over') {
        var win = payload && payload.victory;
        if (win) {
          playTone(523.25, 0.12, 'triangle', 0.08, 0);
          playTone(659.25, 0.12, 'triangle', 0.08, 0.1);
          playTone(1046.5, 0.25, 'triangle', 0.09, 0.2);
        } else {
          playTone(220, 0.2, 'sawtooth', 0.07, 0);
          playTone(146.83, 0.3, 'sawtooth', 0.07, 0.16);
        }
      }
    }

    if (bus) {
      bus.on('puzzle:cleared', function (e) { playEventSound('puzzle:cleared', e.payload); }, 'audio');
      bus.on('defense:summoned', function (e) { playEventSound('defense:summoned', e.payload); }, 'audio');
      bus.on('defense:merged', function (e) { playEventSound('defense:merged', e.payload); }, 'audio');
      ['boss:appeared', 'skill:picked', 'rpg:progress'].forEach(function (n) {
        bus.on(n, function (e) { playEventSound(n, e.payload); }, 'audio');
      });
      bus.on('nuke:warning', function (e) {
        if (e.payload && Math.abs(e.payload.remainingSec - e.payload.totalSec) < 0.05) {
          playEventSound('nuke:warning', e.payload);
        }
      }, 'audio');
      bus.on('nuke:impact', function (e) { playEventSound('nuke:impact', e.payload); }, 'audio');
      bus.on('wave:cleared', function (e) { playEventSound('wave:cleared', e.payload); }, 'audio');
      bus.on('game:over', function (e) { playEventSound('game:over', e.payload); }, 'audio');
    }

    return {
      playTone: playTone,
      playEventSound: playEventSound,
      setVolume: function (v) { volume = Math.max(0, Math.min(1, Number(v) || 0)); },
      getVolume: function () { return volume; },
      getLastPlayed: function () { return lastPlayed.slice(); }
    };
  }

  var api = {
    createAudioFx: createAudioFx
  };

  root.CoordAudioFx = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
