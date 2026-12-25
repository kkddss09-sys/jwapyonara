/*
 * [그림 조각 A] js/art-core.js — 그림 조각들을 모아 꽂고 빼는 틀 + 공용 그리기 도구
 * 입력: install({ bus, tuning, defense, puzzle, rootEl, canvasEl, puzzleEl, fitCanvas(최대배율) })
 *       다른 그림 조각은 CoordArt.add(이름, 만들기함수)로 자기를 등록한다.
 * 출력: defense.setPainter / puzzle.setPainter 에 그림 함수를 꽂는다. 게임 상태는 읽기만 한다.
 * 켜고 끄기: bus.setEnabled('art', false) · 주소 끝에 ?art=0 · index.html에서 이 줄 삭제
 * 조각이 돌려주는 값: { own:{층:함수}, before:{층:함수}, puzzle:함수, events:{이벤트:함수}, enable(), disable() }
 *   own = 그 층의 기본 그림을 대신함, before = 그 층 바로 앞에 덧그림
 */
(function (root) {
  'use strict';

  var LAYERS = ['map', 'slots', 'enemies', 'units', 'bullets', 'overlay', 'notice'];
  var W = 344; // 그림 조각이 쓰는 가로 기준 크기(CSS px)
  var INK = '#2a1a45';
  var TAU = Math.PI * 2;
  var parts = [];

  function add(name, factory) { parts.push({ name: name, factory: factory }); }

  // ---------- 상태와 무관한 그리기 도구 ----------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeBack(t) { t = clamp(t, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; }

  // SVG 경로 글자로 도형 그리기
  function shape(g, d, fill, lw, stroke) {
    var p = new Path2D(d);
    if (fill) { g.fillStyle = fill; g.fill(p); }
    if (lw) { g.lineWidth = lw; g.strokeStyle = stroke || INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); }
  }
  function ell(g, x, y, rx, ry, fill, lw, stroke) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (lw) { g.lineWidth = lw; g.strokeStyle = stroke || INK; g.stroke(); }
  }
  function box(g, x, y, w, h, r, fill, lw, stroke) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (lw) { g.lineWidth = lw; g.strokeStyle = stroke || INK; g.stroke(); }
  }
  function rad(g, x, y, r, stops) {
    var gr = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.05, x, y, r);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(i / (stops.length - 1), stops[i]);
    return gr;
  }
  function lin(g, x0, y0, x1, y1, stops) {
    var gr = g.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(i / (stops.length - 1), stops[i]);
    return gr;
  }
  function star(g, x, y, r, inner, points, rot) {
    g.beginPath();
    for (var i = 0; i < points * 2; i++) {
      var a = (rot || 0) - Math.PI / 2 + (i * Math.PI) / points;
      var rr = i % 2 ? r * inner : r;
      if (i) g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      else g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.closePath();
  }
  function text(g, s, x, y, size, fill, stroke, lw, align) {
    g.font = '900 ' + size + 'px -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
    g.textAlign = align || 'center';
    g.textBaseline = 'middle';
    if (stroke) { g.lineWidth = lw || 3; g.strokeStyle = stroke; g.lineJoin = 'round'; g.strokeText(s, x, y); }
    g.fillStyle = fill;
    g.fillText(s, x, y);
  }

  function install(opts) {
    var bus = opts.bus;
    var canvasEl = opts.canvasEl;
    var cache = {};
    var spriteScale = 2;
    var lastFrame = 0;
    var active = false;
    var built = [];

    var A = {
      INK: INK, TAU: TAU, W: W, H: 216, k: 2, now: 0, dt: 0,
      opts: opts, bus: bus, tuning: opts.tuning || {},
      clamp: clamp, easeOut: easeOut, easeBack: easeBack,
      shape: shape, ell: ell, box: box, rad: rad, lin: lin, star: star, text: text,
      wave: 1,
      unitAnim: {},   // 유닛 id → { t: 마지막 발사 시각, dir: 좌우 }
      enemyHit: {},   // 적 id → 마지막 맞은 시각
      castleHit: -1e9,
      lives: 10,
      reduced: false,
      has: function (name) { return built.some(function (b) { return b.name === name && !b.broken; }); },
      X: function (lx) { return lx * (W / 4); },
      Y: function (ly) { return ly * (A.H / 4); },
      slot: function (c, r) { return { x: (0.62 + c * 0.72) * (W / 4), y: (0.92 + r * 0.72) * (A.H / 4) }; },
      // 크기에 맞춘 그림 배율(지도가 낮으면 살짝 작게, 긴 폰이면 크게)
      fit: function () { return clamp(A.H / 256, 0.84, 1.22); },
      sprite: function (key, w, h, draw) {
        var s = cache[key];
        if (s) return s;
        s = document.createElement('canvas');
        s.width = Math.max(1, Math.ceil(w * spriteScale));
        s.height = Math.max(1, Math.ceil(h * spriteScale));
        s.w = w; s.h = h;
        var g = s.getContext('2d');
        g.scale(spriteScale, spriteScale);
        draw(g);
        cache[key] = s;
        return s;
      },
      drop: function (key) { delete cache[key]; },
      white: function (key, spr) {
        return A.sprite(key + '|white', spr.w, spr.h, function (g) {
          g.drawImage(spr, 0, 0, spr.w, spr.h);
          g.globalCompositeOperation = 'source-atop';
          g.fillStyle = '#fff';
          g.fillRect(0, 0, spr.w, spr.h);
        });
      },
      // 굽는 순간 한 번만: 왼쪽 위는 밝게, 오른쪽 아래는 그늘지게 해서 둥글게 보이게 한다
      polish: function (g, w, h, power) {
        var p = power || 1;
        g.save();
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = lin(g, w * 0.2, h * 0.08, w * 0.72, h * 0.96, ['rgba(255,255,255,' + 0.34 * p + ')', 'rgba(255,255,255,0)', 'rgba(40,10,80,0)', 'rgba(40,10,80,' + 0.36 * p + ')']);
        g.fillRect(-w, -h, w * 3, h * 3);
        g.restore();
      },
      // 스티커처럼 바탕과 또렷이 나뉘는 바깥 테두리 + 입체 빛까지 함께 굽는다
      sticker: function (g, w, h, color, r, draw) {
        function layer() {
          var c = document.createElement('canvas');
          c.width = Math.ceil(w * spriteScale); c.height = Math.ceil(h * spriteScale);
          var x = c.getContext('2d'); x.scale(spriteScale, spriteScale);
          return { c: c, g: x };
        }
        var body = layer(), edge = layer();
        body.g.save(); draw(body.g); body.g.restore();
        // 실루엣을 어긋나게 겹쳐 위쪽 반사광과 발밑 그늘을 분리한다.
        function bevel(offset, tint) {
          var x = edge.g;
          x.save();
          x.clearRect(0,0,w,h);
          x.drawImage(body.c,0,0,w,h);
          x.globalCompositeOperation = 'destination-out';
          x.drawImage(body.c,offset,offset*1.6,w,h);
          x.globalCompositeOperation = 'source-in';
          x.fillStyle = tint;
          x.fillRect(0,0,w,h);
          x.restore();
          body.g.drawImage(edge.c,0,0,w,h);
        }
        bevel(-w*.035,'rgba(44,12,72,.38)');
        bevel(w*.018,'rgba(255,252,212,.46)');
        edge.g.clearRect(0,0,w,h);
        A.polish(body.g, w, h, .8);
        edge.g.drawImage(body.c, 0, 0, w, h);
        edge.g.globalCompositeOperation = 'source-in';
        edge.g.fillStyle = color;
        edge.g.fillRect(0, 0, w, h);
        for (var i = 0; i < 16; i++) g.drawImage(edge.c, Math.cos(i * TAU / 16) * r, Math.sin(i * TAU / 16) * r, w, h);
        g.drawImage(body.c, 0, 0, w, h);
      },
      // 말랑한 연기·빛 덩어리 (color는 #rrggbb)
      puff: function (color) {
        return A.sprite('puff' + color, 48, 48, function (g) {
          var gr = g.createRadialGradient(24, 24, 2, 24, 24, 24);
          gr.addColorStop(0, color);
          gr.addColorStop(0.3, color);
          gr.addColorStop(1, color + '00'); // 같은 색으로 투명해져야 테두리가 하얗게 뜨지 않는다
          g.globalAlpha = 0.9;
          g.fillStyle = gr;
          g.fillRect(0, 0, 48, 48);
        });
      },
      shake: function (amp, ms) {
        if (A.reduced) return;
        shakeAmp = amp; shakeStart = A.now; shakeMs = ms;
      }
    };
    var shakeAmp = 0, shakeStart = -1e9, shakeMs = 1;

    try {
      var mq = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)');
      A.reduced = Boolean(mq && mq.matches);
    } catch (_) {}

    // 느린 폰 지킴이: 한 장 그리는 데 오래 걸리는 상태가 이어지면 해상도 → 알갱이 수 순서로 낮춘다
    var slowMs = 16, frames = 0, level = 0;
    function watchSpeed() {
      var gap = A.now - prevNow;
      prevNow = A.now;
      if (gap <= 0 || gap > 120) return; // 다른 창에 다녀온 틈은 세지 않는다
      slowMs += (gap - slowMs) * 0.04;
      if (++frames < 120 || slowMs < 20 || level >= 2) return;
      level++; frames = 0; slowMs = 16;
      A.lite = level > 1;
      if (opts.fitCanvas) opts.fitCanvas(level === 1 ? 2 : 1.5);
    }
    var prevNow = 0;

    function startFrame(ctx, v) {
      A.now = performance.now();
      A.dt = Math.min(0.05, (A.now - lastFrame) / 1000);
      lastFrame = A.now;
      A.k = v.w / W;
      A.H = v.h / A.k;
      watchSpeed();
      var want = Math.max(1.5, Math.min(3, A.k));
      if (want !== spriteScale) { spriteScale = want; cache = {}; }
    }

    function begin(ctx) {
      ctx.scale(A.k, A.k);
      var st = A.now - shakeStart;
      if (st < shakeMs) {
        var amp = shakeAmp * (1 - st / shakeMs);
        ctx.translate(Math.sin(st * 0.09) * amp, Math.cos(st * 0.071) * amp * 0.7);
      }
    }

    // 조각 하나가 오류를 내면 그 조각만 뺀다
    function safely(part, fn, a, b) {
      if (part.broken) return undefined;
      try {
        return fn(a, b);
      } catch (err) {
        part.broken = true;
        if (part.api.disable) { try { part.api.disable(); } catch (_) {} }
        console.warn('[그림 조각 오류] art-' + part.name + ' 만 끕니다', err);
        return undefined;
      }
    }

    function makePainter(layer) {
      return function (ctx, v) {
        if (layer === 'map') startFrame(ctx, v);
        var owned = false;
        for (var pass = 0; pass < 2; pass++) {
          for (var i = 0; i < built.length; i++) {
            var set = pass ? built[i].api.own : built[i].api.before;
            if (!set || !set[layer] || built[i].broken) continue;
            ctx.save();
            begin(ctx);
            safely(built[i], set[layer], ctx, v);
            ctx.restore();
            if (pass && !built[i].broken) owned = true;
          }
        }
        return owned;
      };
    }

    function puzzlePainter(view) {
      for (var i = 0; i < built.length; i++) {
        if (built[i].api.puzzle) safely(built[i], built[i].api.puzzle, view);
      }
    }

    function setActive(on) {
      if (on === active) return;
      active = on;
      opts.rootEl.classList.toggle('art-on', on);
      built.forEach(function (b) {
        if (b.broken) return;
        var fn = on ? b.api.enable : b.api.disable;
        if (fn) safely(b, fn);
      });
      LAYERS.forEach(function (l) { opts.defense.setPainter(l, on ? makePainter(l) : null); });
      opts.puzzle.setPainter(on ? puzzlePainter : null);
      if (opts.fitCanvas) opts.fitCanvas();
    }

    // 공용 상태(읽기 전용으로 모아 둠)
    bus.on('wave:started', function (e) { A.wave = e.payload.wave; });
    bus.on('wave:stateChanged', function (e) { A.lives = e.payload.lives; A.slow = e.payload.timeScale < 1; });
    bus.on('enemy:leaked', function () { A.castleHit = A.now; }, 'art');

    parts.forEach(function (p) {
      var part = { name: p.name, broken: false, api: {} };
      try { part.api = p.factory(A) || {}; } catch (err) {
        part.broken = true;
        console.warn('[그림 조각 오류] art-' + p.name + ' 준비 실패', err);
      }
      built.push(part);
      Object.keys(part.api.events || {}).forEach(function (name) {
        bus.on(name, function (env) { safely(part, part.api.events[name], env.payload); }, 'art');
      });
    });

    bus.on('module:toggled', function (e) {
      if (e.payload.module === 'art') setActive(e.payload.enabled);
    });

    if (/[?&]art=0/.test(root.location ? root.location.search : '')) bus.setEnabled('art', false);
    else setActive(true);

    // 화면 조각(rpg-ui)이 직업·캐릭터 그림을 빌려 쓰는 곳. 그 그림 조각이 없으면 false
    function lend(fnName) {
      return function (g, id) {
        if (!active || !A[fnName]) return false;
        A[fnName](g, id);
        return true;
      };
    }
    return { setActive: function (on) { bus.setEnabled('art', on); }, isActive: function () { return active; }, parts: built, draw: { job: lend('drawJob'), hero: lend('drawHero'), boss: lend('drawBossPic'), gem: lend('drawGem') } };
  }

  var api = { add: add, install: install, LAYERS: LAYERS };
  root.CoordArt = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
