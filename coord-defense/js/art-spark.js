/*
 * [그림 조각] js/art-spark.js — 처치·합성·뽑기·보스 화려한 파티클
 * 입력: defense:summoned / defense:merged / boss:appeared / boss:defeated / enemy:leaked / game:over / defense:stateChanged, view.enemies (읽기만)
 * 출력: overlay 층 앞(before)에 빛나는 알갱이·별 파티클 (최대 140개 상한, A.lite/A.reduced 시 끔)
 * 켜고 끄기: index.html에서 이 줄을 지우면 추가 화려한 파티클만 사라진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('spark', function (A) {
    var LIM = 140;
    var sparks = [];
    var prev = {};
    var leaked = {};

    function clearAll() {
      sparks = [];
      prev = {};
      leaked = {};
    }

    function orbSprite(color) {
      return A.sprite('sparkOrb' + color, 24, 24, function (g) {
        var gr = g.createRadialGradient(12, 12, 1, 12, 12, 12);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.28, '#ffffff');
        gr.addColorStop(0.55, color);
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 24, 24);
      });
    }

    function starSprite(color) {
      return A.sprite('sparkStar' + color, 28, 28, function (g) {
        var gr = g.createRadialGradient(14, 14, 1, 14, 14, 13);
        gr.addColorStop(0, color);
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.globalAlpha = 0.7;
        g.fillStyle = gr;
        g.fillRect(0, 0, 28, 28);
        g.globalAlpha = 1;
        A.star(g, 14, 14, 11, 0.34, 4);
        g.fillStyle = '#ffffff';
        g.fill();
        g.lineWidth = 1.6;
        g.strokeStyle = color;
        g.stroke();
      });
    }

    function spawn(x, y, colors, count, opts) {
      if (A.lite || A.reduced) return;
      var o = opts || {};
      var baseSpeed = o.speed || 95;
      var grav = o.grav !== undefined ? o.grav : 150;
      var starRatio = o.starRatio !== undefined ? o.starRatio : 0.45;
      var size = o.size || 12;
      var ms = o.ms || 560;
      for (var i = 0; i < count && sparks.length < LIM; i++) {
        var ang = (i / Math.max(1, count)) * A.TAU + (Math.random() - 0.5) * 0.45;
        var sp = baseSpeed * (0.45 + Math.random() * 0.85);
        sparks.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - (o.lift || 32),
          grav: grav,
          sz: size * (0.7 + Math.random() * 0.65),
          c: colors[i % colors.length],
          star: Math.random() < starRatio,
          rot: Math.random() * A.TAU,
          spin: (Math.random() - 0.5) * 8,
          t: A.now,
          ms: ms * (0.75 + Math.random() * 0.5)
        });
      }
    }

    function trackKills(v) {
      if (!v || !v.enemies) return;
      var i, id, e, p;
      for (i = 0; i < v.enemies.length; i++) {
        e = v.enemies[i];
        p = prev[e.id];
        if (p) {
          p.x = A.X(e.x);
          p.y = A.Y(e.y);
          p.boss = Boolean(e.boss);
          p.seen = true;
        } else {
          prev[e.id] = { x: A.X(e.x), y: A.Y(e.y), boss: Boolean(e.boss), seen: true };
        }
      }
      for (id in prev) {
        p = prev[id];
        if (p.seen) {
          p.seen = false;
        } else {
          if (!leaked[id] && !p.boss) {
            spawn(p.x, p.y - 4, ['#ffe066', '#ff8fc7', '#7ce8ff', '#ffffff'], 20, {
              speed: 135, lift: 54, size: 20, ms: 650, starRatio: 0.6
            });
          }
          delete prev[id];
        }
      }
      for (id in leaked) delete leaked[id];
    }

    function beforeOverlay(ctx, v) {
      if (A.lite || A.reduced) {
        sparks.length = 0;
        return;
      }
      trackKills(v);
      var now = A.now;
      for (var i = sparks.length - 1; i >= 0; i--) {
        var s = sparks[i];
        var q = (now - s.t) / s.ms;
        if (q >= 1) {
          sparks[i] = sparks[sparks.length - 1];
          sparks.pop();
          continue;
        }
        s.vy += s.grav * A.dt;
        s.x += s.vx * A.dt;
        s.y += s.vy * A.dt;
        var spr = s.star ? starSprite(s.c) : orbSprite(s.c);
        var d = s.sz * (1 - q * 0.35);
        ctx.globalAlpha = 1 - q * q;
        if (s.star) {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot + q * s.spin);
          ctx.drawImage(spr, -d / 2, -d / 2, d, d);
          ctx.restore();
        } else {
          ctx.drawImage(spr, s.x - d / 2, s.y - d / 2, d, d);
        }
      }
      ctx.globalAlpha = 1;
    }

    function heroTier(kind) {
      var def = kind && root.CoordHeroData ? root.CoordHeroData.byId(kind) : null;
      return def ? def.tier : 1;
    }

    return {
      before: { overlay: beforeOverlay },
      disable: clearAll,
      events: {
        'defense:summoned': function (p) {
          var s = A.slot(p.unit.col, p.unit.row);
          var t = heroTier(p.unit.kind);
          var cols = t === 3 ? ['#ffe14d', '#ff9b45', '#ff70b8', '#ffffff'] : t === 2 ? ['#d59bff', '#7ee8ff', '#ffe066', '#ffffff'] : ['#8de4ff', '#ffe066', '#ffffff'];
          spawn(s.x, s.y, cols, 16 + t * 10, { speed: 120 + t * 28, lift: 62, size: 18 + t * 4, ms: 680 + t * 100, starRatio: 0.65 });
        },
        'defense:merged': function (p) {
          var d = A.slot(p.newUnit.col, p.newUnit.row);
          var high = p.toTier >= 3;
          var cols = high ? ['#ffe14d', '#ff70a6', '#ff9b45', '#ffffff'] : ['#8fff9b', '#ffe066', '#7ce8ff', '#ffffff'];
          spawn(d.x, d.y - 4, cols, high ? 52 : 34, { speed: high ? 185 : 145, lift: 72, size: high ? 28 : 22, ms: high ? 880 : 720, starRatio: 0.7 });
        },
        'boss:appeared': function () {
          spawn(A.X(0.22), A.Y(0.35), ['#ff4d6d', '#ffe14d', '#b98cff', '#ffffff'], 38, { speed: 155, lift: 36, size: 24, ms: 820, starRatio: 0.6 });
        },
        'boss:defeated': function (p) {
          var bx = A.X(p.x), by = A.Y(p.y) - 10;
          spawn(bx, by, ['#ffe14d', '#ff70b8', '#7ce8ff', '#ffffff'], 56, { speed: 220, lift: 78, size: 28, ms: 960, starRatio: 0.75 });
          spawn(bx, by, ['#ffd23e', '#b98cff', '#ffffff'], 28, { speed: 125, lift: 40, size: 22, ms: 760, starRatio: 0.45 });
        },
        'enemy:leaked': function (p) { leaked[p.enemyId] = true; },
        'game:over': clearAll,
        'defense:stateChanged': function (p) { if (p.reason === 'reset') clearAll(); }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
