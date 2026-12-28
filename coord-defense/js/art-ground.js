/*
 * [그림 조각] js/art-ground.js — 바닥 질감 (고정 시드 노이즈)
 * 입력: A.W, A.H, A.season, view.enabled (읽기만)
 * 출력: slots 층 앞(before: 지도 위, 캐릭터·성·소환문 아래)에 연한 바닥 질감 덧그림
 * 켜고 끄기: index.html에서 이 줄을 지우면 바닥 질감만 사라진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('ground', function (A) {
    var lastKey = '';

    var PAL = {
      base: {
        patchA: 'rgba(42, 130, 82, 0.24)',
        patchB: 'rgba(215, 250, 145, 0.28)',
        tuftA: 'rgba(24, 112, 74, 0.72)',
        tuftB: 'rgba(185, 245, 120, 0.78)',
        fl: ['#ff8fb8', '#ffffff', '#ffe066', '#c6a2ff']
      },
      spring: {
        patchA: 'rgba(88, 172, 92, 0.22)',
        patchB: 'rgba(255, 232, 244, 0.30)',
        tuftA: 'rgba(50, 138, 76, 0.72)',
        tuftB: 'rgba(215, 248, 145, 0.80)',
        fl: ['#ff7fb2', '#ffffff', '#ffc4de', '#ff9ccb']
      },
      summer: {
        patchA: 'rgba(0, 105, 88, 0.26)',
        patchB: 'rgba(185, 255, 115, 0.26)',
        tuftA: 'rgba(0, 92, 78, 0.76)',
        tuftB: 'rgba(170, 248, 95, 0.78)',
        fl: ['#ffe23d', '#ff6b4a', '#ffffff', '#ff9f43']
      },
      autumn: {
        patchA: 'rgba(145, 62, 24, 0.26)',
        patchB: 'rgba(255, 224, 120, 0.28)',
        tuftA: 'rgba(130, 56, 22, 0.75)',
        tuftB: 'rgba(245, 185, 75, 0.78)',
        fl: ['#ff5a2a', '#ffc02e', '#d93829', '#ff9234']
      },
      winter: {
        patchA: 'rgba(115, 155, 215, 0.24)',
        patchB: 'rgba(255, 255, 255, 0.42)',
        tuftA: 'rgba(105, 145, 200, 0.65)',
        tuftB: 'rgba(240, 248, 255, 0.85)',
        fl: ['#ffffff', '#dff0ff', '#eef7ff', '#c8e2ff']
      }
    };

    function seeded(s) {
      return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    }

    function isGrassArea(x, y, pad) {
      var q = A.fit();
      var x0 = A.X(0.22), x1 = A.X(3.68), y0 = A.Y(0.35), y1 = A.Y(3.65);
      var w = Math.min(31, 27 * q);
      var roadHalf = w * 0.62 + 6 + pad;
      if (x >= x0 - roadHalf && x <= x1 + roadHalf && Math.abs(y - y0) <= roadHalf) return false;
      if (y >= y0 - roadHalf && y <= y1 + roadHalf && Math.abs(x - x1) <= roadHalf) return false;
      if (x >= x0 - roadHalf && x <= x1 + roadHalf && Math.abs(y - y1) <= roadHalf) return false;
      var px = A.X(3.24), py = A.Y(1.5);
      var prx = 24 + pad, pry = 17 + pad;
      if (((x - px) * (x - px)) / (prx * prx) + ((y - py) * (y - py)) / (pry * pry) <= 1) return false;
      var rx = 27 * q + pad, ry = 14.5 * q + pad;
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          var s = A.slot(c, r);
          var dx = x - s.x, dy = y - (s.y + 9);
          if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1) return false;
        }
      }
      return true;
    }

    function groundTexture() {
      var key = 'groundNoise' + Math.round(A.H) + (A.season || '');
      if (key !== lastKey) {
        if (lastKey) A.drop(lastKey);
        lastKey = key;
      }
      return A.sprite(key, A.W, A.H, function (g) {
        var rnd = seeded(4219);
        var P = PAL[A.season] || PAL.base;
        var i, x, y;
        // 1) 잔디 얼룩
        for (i = 0; i < 65; i++) {
          x = rnd() * A.W;
          y = rnd() * A.H;
          var rx = 8 + rnd() * 14;
          var ry = rx * (0.42 + rnd() * 0.18);
          if (!isGrassArea(x, y, rx * 0.7)) continue;
          g.fillStyle = i % 2 ? P.patchA : P.patchB;
          g.beginPath();
          g.ellipse(x, y, rx, ry, (rnd() - 0.5) * 0.5, 0, A.TAU);
          g.fill();
        }
        // 2) 풀포기
        g.lineCap = 'round';
        for (i = 0; i < 160; i++) {
          x = rnd() * A.W;
          y = rnd() * A.H;
          if (!isGrassArea(x, y, 6)) continue;
          var sc = 0.85 + rnd() * 0.55;
          g.strokeStyle = i % 3 ? P.tuftA : P.tuftB;
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(x - 3 * sc, y - 4 * sc);
          g.lineTo(x, y);
          g.lineTo(x + 0.4 * sc, y - 5.5 * sc);
          g.moveTo(x, y);
          g.lineTo(x + 3.2 * sc, y - 4.2 * sc);
          g.stroke();
        }
        // 3) 작은 꽃 (겨울은 눈 알갱이)
        var flCount = A.season === 'winter' ? 110 : 85;
        for (i = 0; i < flCount; i++) {
          x = rnd() * A.W;
          y = rnd() * A.H;
          if (!isGrassArea(x, y, 5)) continue;
          var col = P.fl[i % P.fl.length];
          if (A.season === 'winter') {
            var sr = 1.6 + rnd() * 1.8;
            g.fillStyle = 'rgba(110, 150, 210, 0.35)';
            g.beginPath();
            g.ellipse(x + 0.6, y + 0.9, sr, sr * 0.8, 0, 0, A.TAU);
            g.fill();
            g.fillStyle = col;
            g.beginPath();
            g.arc(x, y, sr, 0, A.TAU);
            g.fill();
          } else {
            var pr = 2.0 + rnd() * 0.7;
            g.fillStyle = col;
            for (var p = 0; p < 5; p++) {
              var a = p * 1.2566;
              g.beginPath();
              g.arc(x + Math.cos(a) * pr, y + Math.sin(a) * pr, pr * 0.72, 0, A.TAU);
              g.fill();
            }
            g.fillStyle = '#ffe566';
            g.beginPath();
            g.arc(x, y, pr * 0.58, 0, A.TAU);
            g.fill();
          }
        }
      });
    }

    function beforeSlots(ctx, v) {
      if (!v || !v.enabled) return;
      var tex = groundTexture();
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.drawImage(tex, 0, 0, A.W, A.H);
      ctx.restore();
    }

    return {
      before: {
        slots: beforeSlots
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
