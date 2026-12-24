/*
 * [레고 조각 7] js/audio-fx.js — 자체 합성 효과음 (외부 음원 0개)
 * 입력: event-bus 이벤트 (puzzle:cleared, defense:summoned, defense:merged, nuke:warning, nuke:impact, wave:cleared, game:over)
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
        gain.gain.setValueAtTime(gainVal || 0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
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
        playTone(523.25, 0.09, 'triangle', 0.08, 0);
        playTone(659.25, 0.12, 'triangle', 0.08, 0.06);
      } else if (name === 'defense:summoned') {
        playTone(440, 0.08, 'sine', 0.07, 0);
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
