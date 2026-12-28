/*
 * [그림 조각] js/art-shadow.js — 영웅·적·보스 발밑 부드러운 타원 그림자
 * 입력: view.units, view.enemies, view.draggingUnit, view.dragPos, view.enabled (읽기만)
 * 출력: enemies·units·bullets(보스) 층의 캐릭터 아래(before)에 미리 구운 부드러운 타원 그림자
 * 켜고 끄기: index.html에서 이 줄을 지우면 부드러운 그림자만 사라진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('shadow', function (A) {
    function shadowSprite() {
      return A.sprite('softShadow', 64, 64, function (g) {
        var gr = g.createRadialGradient(32, 32, 4, 32, 32, 31);
        gr.addColorStop(0, 'rgba(18, 10, 38, 0.54)');
        gr.addColorStop(0.62, 'rgba(18, 10, 38, 0.46)');
        gr.addColorStop(0.86, 'rgba(18, 10, 38, 0.18)');
        gr.addColorStop(1, 'rgba(18, 10, 38, 0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
      });
    }

    function drawOval(ctx, x, y, w, h, alpha) {
      var spr = shadowSprite();
      if (alpha !== undefined) ctx.globalAlpha = alpha;
      ctx.drawImage(spr, x - w / 2, y - h / 2, w, h);
      if (alpha !== undefined) ctx.globalAlpha = 1;
    }

    var slotCache = {};
    var cacheW = 0, cacheH = 0;

    function getSlot(col, row) {
      if (cacheW !== A.W || cacheH !== A.H) {
        slotCache = {};
        cacheW = A.W;
        cacheH = A.H;
      }
      var key = col + ',' + row;
      var s = slotCache[key];
      if (!s) {
        s = A.slot(col, row);
        slotCache[key] = s;
      }
      return s;
    }

    function beforeUnits(ctx, v) {
      if (!v || !v.enabled || !v.units) return;
      var fit = A.fit();
      var drag = v.draggingUnit && v.dragPos ? v.draggingUnit : null;
      for (var i = 0; i < v.units.length; i++) {
        var u = v.units[i];
        if (u === drag) continue;
        var s = getSlot(u.col, u.row);
        var t = u.tier || 1;
        // art-unit.js drawPlate(43*fit x 20*fit, y+9)보다 넓고 아래·오른쪽으로 비껴 초승달 그림자가 보이게 한다
        var w = (54 + t * 4) * fit;
        var h = (22 + t * 2) * fit;
        drawOval(ctx, s.x + 3 * fit, s.y + 15.5 * fit, w, h);
      }
      if (drag && v.units.indexOf(drag) !== -1) {
        drawOval(ctx, A.X(v.dragPos.x) + 3 * fit, A.Y(v.dragPos.y) + 18 * fit, 46 * fit, 18 * fit, 0.52);
      }
    }

    function beforeEnemies(ctx, v) {
      if (!v || !v.enabled || !v.enemies) return;
      var fit = A.fit();
      for (var i = 0; i < v.enemies.length; i++) {
        var en = v.enemies[i];
        if (en.hp <= 0) continue;
        if (en.boss && A.drawBoss && A.has('boss')) continue;
        var grow = A.clamp(en.progress / 0.035, 0.25, 1);
        var big = en.boss ? 1.7 : 1;
        drawOval(ctx, A.X(en.x) + 3 * fit, A.Y(en.y) + 14 * fit, 42 * fit * grow * big, 17 * fit * grow * big);
      }
    }

    function beforeBullets(ctx, v) {
      if (!v || !v.enabled || !v.enemies) return;
      if (!A.has('boss') || !A.has('enemy')) return;
      var fit = A.fit();
      for (var i = 0; i < v.enemies.length; i++) {
        var en = v.enemies[i];
        if (!en.boss || en.hp <= 0) continue;
        var grow = A.clamp(en.progress / 0.035, 0.35, 1);
        drawOval(ctx, A.X(en.x) + 4 * fit, A.Y(en.y) + 16 * fit, 68 * fit * grow, 26 * fit * grow);
      }
    }

    return {
      before: {
        units: beforeUnits,
        enemies: beforeEnemies,
        bullets: beforeBullets
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
