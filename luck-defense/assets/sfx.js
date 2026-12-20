/* 운빨 디펜스 효과음 (Web Audio 합성 전용, 소리 파일·외부 라이브러리 없음)
 * - LD.on(...) 구독만 한다. 게임 코드를 바꾸지 않는다.
 * - 마스터: Gain(약 -12dB) -> DynamicsCompressor -> destination
 * - 모든 소리는 끝을 지수 페이드아웃으로 0 근처까지 내린 뒤 멈춘다(맨 끝 큰 소리 금지).
 * - 합성 함수는 ctx(실시간/오프라인 겸용)와 출력 노드를 받는 순수 함수(SYN)라 OfflineAudioContext로 수치 검증한다.
 * - window.LDSfx = { play(name, opts), isReady(), test(), SYN, NAMES, buildMaster }
 */
(function (global) {
  'use strict';
  try {
    var MASTER_GAIN = 0.25; // 약 -12dB
    var MAX_PER_100MS = 6;
    var SAME_MIN_GAP = 0.04; // 초
    var EPS = 0.0001;
    var LEVEL = 1.6; // 원음 전체 크기 배율(원음 최대 0.9 이하 유지 확인됨)

    /* ---------- 기본 부품 ---------- */
    // 음 하나: 오실레이터 + 엔벨로프(빠른 어택, 지수 감쇠). 끝 시각(초)을 돌려준다.
    function tone(ctx, dest, t, o) {
      var type = o.type || 'sine';
      var a = o.a == null ? 0.005 : o.a;
      var d = o.d == null ? 0.15 : o.d; // 감쇠 길이
      var v = (o.v == null ? 0.3 : o.v) * LEVEL;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(o.f, t);
      if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glide || (a + d)));
      if (o.detune) osc.detune.setValueAtTime(o.detune, t);
      g.gain.setValueAtTime(EPS, t);
      g.gain.linearRampToValueAtTime(v, t + a);
      g.gain.exponentialRampToValueAtTime(EPS, t + a + d);
      g.gain.setValueAtTime(0, t + a + d + 0.005);
      var out = g;
      if (o.lp) {
        var f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(o.lp, t);
        if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + a + d);
        f.Q.value = o.q || 0.7;
        g.connect(f);
        out = f;
      }
      osc.connect(g);
      out.connect(dest);
      var end = t + a + d + 0.02;
      osc.start(t);
      osc.stop(end);
      osc.onended = function () {
        try { osc.disconnect(); g.disconnect(); if (out !== g) out.disconnect(); } catch (_) {}
      };
      return end;
    }

    var noiseCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    function noiseBuf(ctx) {
      var b = noiseCache && noiseCache.get(ctx);
      if (b) return b;
      var len = Math.floor(ctx.sampleRate * 0.5);
      b = ctx.createBuffer(1, len, ctx.sampleRate);
      var ch = b.getChannelData(0);
      var s = 12345; // 고정 시드(검증 재현성)
      for (var i = 0; i < len; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; ch[i] = (s / 0x7fffffff) * 2 - 1; }
      if (noiseCache) noiseCache.set(ctx, b);
      return b;
    }
    // 잡음 버스트(필터 통과)
    function noise(ctx, dest, t, o) {
      var src = ctx.createBufferSource();
      src.buffer = noiseBuf(ctx);
      var f = ctx.createBiquadFilter();
      f.type = o.ft || 'bandpass';
      f.frequency.setValueAtTime(o.f || 2000, t);
      if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + (o.d || 0.1));
      f.Q.value = o.q || 1;
      var g = ctx.createGain();
      var a = o.a == null ? 0.002 : o.a;
      var d = o.d || 0.08;
      g.gain.setValueAtTime(EPS, t);
      g.gain.linearRampToValueAtTime((o.v || 0.3) * LEVEL, t + a);
      g.gain.exponentialRampToValueAtTime(EPS, t + a + d);
      g.gain.setValueAtTime(0, t + a + d + 0.005);
      src.connect(f); f.connect(g); g.connect(dest);
      var end = t + a + d + 0.02;
      src.start(t);
      src.stop(end);
      src.onended = function () { try { src.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
      return end;
    }

    function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); } // MIDI -> Hz
    function maxOf(a, b) { return a > b ? a : b; }

    // 반짝이(고음 사인 몇 개 흩뿌림)
    function sparkle(ctx, dest, t, base, count, v) {
      var end = t;
      var steps = [0, 4, 7, 12, 16, 19, 24];
      for (var i = 0; i < count; i++) {
        end = maxOf(end, tone(ctx, dest, t + i * 0.035, { f: hz(base + steps[i % steps.length]), type: 'sine', a: 0.003, d: 0.18, v: v }));
      }
      return end;
    }
    // 동전 '짤랑'(두 고음 사각+잡음 살짝)
    function coinDing(ctx, dest, t, v, pitch) {
      var p = pitch || 0;
      var e1 = tone(ctx, dest, t, { f: hz(88 + p), type: 'square', a: 0.002, d: 0.05, v: v * 0.45, lp: 6000 });
      var e2 = tone(ctx, dest, t + 0.045, { f: hz(95 + p), type: 'square', a: 0.002, d: 0.16, v: v * 0.45, lp: 6000 });
      noise(ctx, dest, t, { f: 7000, q: 2, d: 0.03, v: v * 0.25 });
      return maxOf(e1, e2);
    }

    /* ---------- 소리별 합성 함수: (ctx, dest, t, opts) -> 끝 시각 ---------- */
    var RANK = { common: 0, rare: 1, legend: 2, mythic: 3 };
    var SYN = {
      // 일반 뽑기 틱 — 등급이 오를수록 음이 높다
      draw_common: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(72), f2: hz(79), glide: 0.04, type: 'triangle', a: 0.003, d: 0.08, v: 0.35 });
        return tone(ctx, d, t + 0.05, { f: hz(79), type: 'sine', a: 0.003, d: 0.09, v: 0.22 });
      },
      // 희귀: 상승 틱 + 반짝
      draw_rare: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(76), f2: hz(83), glide: 0.05, type: 'triangle', a: 0.003, d: 0.08, v: 0.32 });
        return sparkle(ctx, d, t + 0.06, 84, 4, 0.16);
      },
      // 전설: 밝고 짧은 아르페지오 팡파르(C 장조 도-미-솔-도 + 마지막 화음 페이드)
      draw_legend: function (ctx, d, t) {
        var notes = [72, 76, 79, 84];
        var end = t;
        for (var i = 0; i < notes.length; i++) {
          end = maxOf(end, tone(ctx, d, t + i * 0.07, { f: hz(notes[i]), type: 'square', a: 0.004, d: 0.12, v: 0.13, lp: 4200 }));
          tone(ctx, d, t + i * 0.07, { f: hz(notes[i] - 12), type: 'triangle', a: 0.004, d: 0.12, v: 0.14 });
        }
        var tc = t + 0.28;
        [72, 76, 79, 84].forEach(function (n) {
          end = maxOf(end, tone(ctx, d, tc, { f: hz(n), type: 'sawtooth', a: 0.01, d: 0.55, v: 0.06, lp: 3200, lp2: 900 }));
        });
        end = maxOf(end, sparkle(ctx, d, tc + 0.02, 91, 5, 0.08));
        return end;
      },
      // 신화: 위로 쓸어 올리는 스윕 + 큰 화음(묵직한 저음 포함) + 반짝 비
      draw_mythic: function (ctx, d, t) {
        var end = tone(ctx, d, t, { f: 180, f2: 1800, glide: 0.35, type: 'sawtooth', a: 0.05, d: 0.32, v: 0.12, lp: 1200, lp2: 6000, q: 4 });
        noise(ctx, d, t, { ft: 'bandpass', f: 600, f2: 8000, q: 1.5, a: 0.2, d: 0.18, v: 0.12 });
        var tc = t + 0.36;
        [48, 60, 64, 67, 72, 76].forEach(function (n, i) {
          end = maxOf(end, tone(ctx, d, tc, { f: hz(n), type: i < 2 ? 'triangle' : 'sawtooth', detune: (i % 2 ? 7 : -7), a: 0.012, d: 0.9, v: i < 2 ? 0.13 : 0.05, lp: 3500, lp2: 700 }));
        });
        tone(ctx, d, tc, { f: 70, f2: 40, glide: 0.25, type: 'sine', a: 0.005, d: 0.3, v: 0.3 });
        end = maxOf(end, sparkle(ctx, d, tc + 0.05, 88, 7, 0.07));
        return end;
      },
      // 천장 도달 상승음(전설/신화 앞에 덧붙임)
      pity_rise: function (ctx, d, t) {
        var end = t;
        for (var i = 0; i < 5; i++) end = maxOf(end, tone(ctx, d, t + i * 0.04, { f: hz(67 + i * 2), type: 'triangle', a: 0.003, d: i === 4 ? 0.25 : 0.06, v: i === 4 ? 0.12 : 0.1 + i * 0.01 }));
        return end;
      },
      unitPlaced: function (ctx, d, t) {
        return tone(ctx, d, t, { f: 520, f2: 260, glide: 0.05, type: 'sine', a: 0.002, d: 0.15, v: 0.35 });
      },
      // 합성: 팝 + 상승 두 음, 상위 등급일수록 풍성
      merge: function (ctx, d, t, o) {
        var r = RANK[(o && o.toRarity) || 'rare'] || 1;
        noise(ctx, d, t, { ft: 'bandpass', f: 1500, q: 2, d: 0.04, v: 0.25 });
        tone(ctx, d, t, { f: 300, f2: 900, glide: 0.04, type: 'sine', a: 0.002, d: 0.06, v: 0.3 });
        var base = 67 + r * 3;
        var end = tone(ctx, d, t + 0.06, { f: hz(base), type: 'triangle', a: 0.004, d: 0.12, v: 0.25 });
        end = maxOf(end, tone(ctx, d, t + 0.13, { f: hz(base + 7), type: 'triangle', a: 0.004, d: 0.22, v: 0.25 }));
        if (r >= 2) {
          end = maxOf(end, tone(ctx, d, t + 0.13, { f: hz(base + 12), type: 'square', a: 0.004, d: 0.25, v: 0.07, lp: 3500 }));
          end = maxOf(end, sparkle(ctx, d, t + 0.16, base + 17, r === 3 ? 6 : 3, 0.08));
        }
        if (r >= 3) end = maxOf(end, tone(ctx, d, t + 0.13, { f: hz(base - 12), type: 'triangle', a: 0.01, d: 0.5, v: 0.16 }));
        return end;
      },
      upgrade_success: function (ctx, d, t) {
        var end = t;
        [76, 81, 88].forEach(function (n, i) { end = maxOf(end, tone(ctx, d, t + i * 0.06, { f: hz(n), type: 'triangle', a: 0.003, d: 0.14, v: 0.25 })); });
        return maxOf(end, sparkle(ctx, d, t + 0.16, 93, 3, 0.08));
      },
      upgrade_keep: function (ctx, d, t) {
        return tone(ctx, d, t, { f: hz(55), type: 'triangle', a: 0.003, d: 0.1, v: 0.3 });
      },
      upgrade_drop: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(64), f2: hz(48), glide: 0.18, type: 'square', a: 0.004, d: 0.2, v: 0.12, lp: 1500 });
        return tone(ctx, d, t + 0.16, { f: 110, f2: 70, glide: 0.08, type: 'sine', a: 0.002, d: 0.12, v: 0.3 });
      },
      // 올인 성공: 동전 짤랑 연속 + 상승 화음
      allin_win: function (ctx, d, t) {
        var end = t;
        for (var i = 0; i < 6; i++) end = maxOf(end, coinDing(ctx, d, t + i * 0.06, 0.32, (i % 3) * 2));
        var tc = t + 0.4;
        [72, 76, 79].forEach(function (n, i) { end = maxOf(end, tone(ctx, d, tc + i * 0.05, { f: hz(n), type: 'triangle', a: 0.005, d: 0.4, v: 0.15 })); });
        end = maxOf(end, tone(ctx, d, tc + 0.15, { f: hz(84), type: 'sine', a: 0.01, d: 0.55, v: 0.14 }));
        return end;
      },
      allin_lose: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(60), f2: hz(48), glide: 0.25, type: 'sawtooth', a: 0.01, d: 0.3, v: 0.1, lp: 900 });
        return tone(ctx, d, t + 0.22, { f: hz(43), f2: hz(36), glide: 0.3, type: 'triangle', a: 0.01, d: 0.35, v: 0.28 });
      },
      exchange: function (ctx, d, t) {
        noise(ctx, d, t, { ft: 'highpass', f: 3000, q: 0.7, d: 0.02, v: 0.2 });
        return tone(ctx, d, t + 0.01, { f: hz(84), type: 'triangle', a: 0.002, d: 0.15, v: 0.2 });
      },
      sell: function (ctx, d, t) {
        return coinDing(ctx, d, t, 0.3, -2);
      },
      waveStart: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(69), type: 'sine', a: 0.01, d: 0.12, v: 0.22 });
        return tone(ctx, d, t + 0.09, { f: hz(74), type: 'sine', a: 0.01, d: 0.18, v: 0.22 });
      },
      // 보스: 낮은 톱니파 뿔피리 2회
      boss: function (ctx, d, t) {
        var end = t;
        [0, 0.42].forEach(function (off, i) {
          var f0 = i === 0 ? hz(41) : hz(44);
          end = maxOf(end, tone(ctx, d, t + off, { f: f0 * 0.97, f2: f0, glide: 0.08, type: 'sawtooth', a: 0.06, d: 0.32, v: 0.18, lp: 700, lp2: 300, q: 2 }));
          tone(ctx, d, t + off, { f: f0 * 1.003, type: 'sawtooth', detune: 12, a: 0.06, d: 0.32, v: 0.1, lp: 600, lp2: 250 });
        });
        return end;
      },
      hpLoss: function (ctx, d, t) {
        noise(ctx, d, t, { ft: 'lowpass', f: 400, q: 0.7, d: 0.1, v: 0.35 });
        return tone(ctx, d, t, { f: 120, f2: 50, glide: 0.12, type: 'sine', a: 0.002, d: 0.16, v: 0.45 });
      },
      coin: function (ctx, d, t, o) {
        var n = Math.min(3, Math.max(1, (o && o.count) || 1));
        var end = t;
        for (var i = 0; i < n; i++) end = maxOf(end, tone(ctx, d, t + i * 0.045, { f: hz(91 + i * 2), type: 'sine', a: 0.002, d: 0.08, v: 0.18 }));
        return end;
      },
      abilityPicked: function (ctx, d, t) {
        tone(ctx, d, t, { f: hz(79), f2: hz(91), glide: 0.1, type: 'triangle', a: 0.004, d: 0.14, v: 0.2 });
        return sparkle(ctx, d, t + 0.08, 91, 4, 0.1);
      },
      victory: function (ctx, d, t) {
        var end = t;
        var seq = [[72, 0], [76, 0.1], [79, 0.2], [84, 0.32]];
        seq.forEach(function (s, i) {
          end = maxOf(end, tone(ctx, d, t + s[1], { f: hz(s[0]), type: 'square', a: 0.005, d: i === 3 ? 0.2 : 0.1, v: 0.11, lp: 4000 }));
          tone(ctx, d, t + s[1], { f: hz(s[0] - 12), type: 'triangle', a: 0.005, d: 0.12, v: 0.13 });
        });
        var tc = t + 0.46;
        [67, 72, 76, 79].forEach(function (n) { end = maxOf(end, tone(ctx, d, tc, { f: hz(n), type: 'triangle', a: 0.02, d: 0.8, v: 0.09 })); });
        return maxOf(end, sparkle(ctx, d, tc, 91, 4, 0.06));
      },
      defeat: function (ctx, d, t) {
        var end = t;
        [[67, 0], [63, 0.28], [60, 0.56]].forEach(function (s, i) {
          end = maxOf(end, tone(ctx, d, t + s[1], { f: hz(s[0]), f2: i === 2 ? hz(s[0]) * 0.97 : null, glide: 0.6, type: 'triangle', a: 0.02, d: i === 2 ? 0.7 : 0.3, v: 0.25 }));
          tone(ctx, d, t + s[1], { f: hz(s[0] - 12), type: 'sine', a: 0.02, d: i === 2 ? 0.7 : 0.3, v: 0.12 });
        });
        return end;
      }
    };
    var NAMES = Object.keys(SYN);

    function buildMaster(ctx) {
      var g = ctx.createGain();
      g.gain.value = MASTER_GAIN;
      var c = ctx.createDynamicsCompressor();
      c.threshold.value = -18; c.knee.value = 12; c.ratio.value = 6;
      c.attack.value = 0.003; c.release.value = 0.15;
      g.connect(c); c.connect(ctx.destination);
      return g;
    }

    /* ---------- 실시간 재생기 ---------- */
    var ctx = null, master = null, unlocked = false;
    var lastByName = {}, recent = [];
    var AC = global.AudioContext || global.webkitAudioContext;

    function enabled() {
      try { return !global.LD || typeof global.LD.sfxEnabled !== 'function' || global.LD.sfxEnabled(); } catch (_) { return true; }
    }
    // 소리 크기(0~100, 기본 100 = 기존 소리 그대로). 이 기기에만 저장한다.
    var VOL_KEY = 'zw_luck_defense_sfx_vol';
    function getVolume() {
      try {
        var v = global.localStorage && global.localStorage.getItem(VOL_KEY);
        if (v !== null && v !== undefined && v !== '') {
          var n = Number(v);
          if (Number.isFinite(n)) return Math.max(0, Math.min(100, Math.round(n)));
        }
      } catch (_) {}
      return 100;
    }
    function applyVolume() {
      try { if (master) master.gain.value = MASTER_GAIN * getVolume() / 100; } catch (_) {}
    }
    function setVolume(v) {
      var n = Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
      try { if (global.localStorage) global.localStorage.setItem(VOL_KEY, String(n)); } catch (_) {}
      applyVolume();
      return n;
    }
    function ensure() {
      if (ctx || !AC) return ctx;
      ctx = new AC();
      master = buildMaster(ctx);
      applyVolume();
      return ctx;
    }
    function unlock() {
      try {
        unlocked = true;
        if (!enabled()) return;
        ensure();
        if (ctx && ctx.state === 'suspended') ctx.resume();
      } catch (_) {}
    }
    function isReady() { return !!(ctx && unlocked && ctx.state === 'running'); }

    function play(name, opts) {
      try {
        if (!enabled() || !unlocked || !SYN[name]) return false;
        if (typeof document !== 'undefined' && document.hidden) return false;
        ensure();
        if (!ctx || ctx.state !== 'running') { if (ctx) ctx.resume(); return false; }
        var now = ctx.currentTime;
        if (lastByName[name] != null && now - lastByName[name] < SAME_MIN_GAP) return false;
        recent = recent.filter(function (x) { return now - x < 0.1; });
        if (recent.length >= MAX_PER_100MS) return false;
        recent.push(now);
        lastByName[name] = now;
        SYN[name](ctx, master, now + 0.01, opts || {});
        return true;
      } catch (e) { return false; }
    }

    // 데모·점검용: 모든 소리를 0.9초 간격으로 차례로
    function test() {
      try {
        unlock();
        NAMES.forEach(function (n, i) { setTimeout(function () { lastByName[n] = null; play(n, { toRarity: 'mythic', count: 3 }); }, i * 900); });
        return NAMES.slice();
      } catch (_) { return []; }
    }

    if (typeof document !== 'undefined') {
      ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
        document.addEventListener(ev, unlock, { capture: true, passive: true });
      });
      document.addEventListener('visibilitychange', function () {
        try {
          if (!ctx) return;
          if (document.hidden) ctx.suspend();
          else if (unlocked && enabled()) ctx.resume();
        } catch (_) {}
      });
    }

    /* ---------- 이벤트 버스 구독 ---------- */
    var lastDrawAt = 0, prevPity = 0, pendingCoin = 0, coinTimer = null;
    var PITY_CEIL = 20;
    function nowMs() { return Date.now(); }

    function subscribe(LD) {
      function on(t, fn) { LD.on(t, function (p) { try { fn(p || {}); } catch (_) {} }); }
      on('draw', function (p) {
        lastDrawAt = nowMs();
        var r = p.rarity || 'common';
        // 천장: 직전 천장 카운트가 상한 바로 앞이었고 이번에 전설 이상이면 상승음 먼저
        var hitCeil = (r === 'legend' || r === 'mythic') && prevPity >= PITY_CEIL - 1;
        prevPity = typeof p.pity === 'number' ? p.pity : prevPity;
        if (hitCeil) { play('pity_rise'); setTimeout(function () { play('draw_' + r); }, 200); }
        else play('draw_' + (SYN['draw_' + r] ? r : 'common'));
      });
      on('unitPlaced', function () { if (nowMs() - lastDrawAt > 120) play('unitPlaced'); });
      on('merge', function (p) { play('merge', p); });
      on('upgrade', function (p) {
        var r = p.result === 'success' ? 'upgrade_success' : p.result === 'keep' ? 'upgrade_keep' : 'upgrade_drop';
        play(r);
      });
      on('allin', function (p) { play(p.win ? 'allin_win' : 'allin_lose'); });
      on('exchange', function () { play('exchange'); });
      on('sell', function () { play('sell'); });
      on('waveStart', function (p) { play(p.isBoss ? 'boss' : 'waveStart'); });
      on('bossSpawn', function () { play('boss'); }); // waveStart(isBoss)와 붙어 오면 boss 최소 간격·중복 방지로 한 번만
      on('hpLoss', function () { play('hpLoss'); });
      on('coin', function (p) {
        if (!(p.delta > 0)) return;
        pendingCoin++;
        if (coinTimer) return;
        coinTimer = setTimeout(function () { var n = pendingCoin; pendingCoin = 0; coinTimer = null; play('coin', { count: n }); }, 90);
      });
      on('abilityPicked', function () { play('abilityPicked'); });
      on('gameOver', function (p) { play(p.victory ? 'victory' : 'defeat'); });
    }
    // boss 중복 방지: 1.2초 안의 두 번째 boss는 무시
    var _play = play;
    play = function (name, opts) {
      if (name === 'boss' && ctx && lastByName.boss != null && ctx.currentTime - lastByName.boss < 1.2) return false;
      return _play(name, opts);
    };

    if (global.LD && typeof global.LD.on === 'function') subscribe(global.LD);

    global.LDSfx = {
      play: function (n, o) { return play(n, o); },
      isReady: isReady,
      test: test,
      unlock: unlock,
      getVolume: getVolume,
      setVolume: setVolume,
      SYN: SYN,
      NAMES: NAMES,
      buildMaster: buildMaster,
      MASTER_GAIN: MASTER_GAIN
    };
  } catch (err) {
    try { if (global.console) console.warn('[sfx] 비활성:', err); } catch (_) {}
    global.LDSfx = global.LDSfx || { play: function () { return false; }, isReady: function () { return false; }, test: function () { return []; } };
  }
}(typeof window !== 'undefined' ? window : globalThis));
