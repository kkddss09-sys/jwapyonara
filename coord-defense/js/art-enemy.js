/*
 * [그림 조각 D] js/art-enemy.js — 적 캐릭터 4종과 걷는 움직임·체력바
 * 입력: view.enemies(id·x·y·hp·maxHp·progress 읽기만), A.wave(현재 웨이브), A.enemyHit(맞은 시각)
 * 출력: enemies 층 그림, 다른 조각이 쓰는 A.enemySprite(웨이브, 걸음칸)
 * 참고: 웨이브마다 모습만 다르고 능력은 같다. 1~3 젤리 · 4~6 버섯 · 7~9 용암 딱정벌레 · 10 유령 기사
 * 켜고 끄기: index.html에서 이 줄을 지우면 빨간 동그라미 적으로 돌아간다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('enemy', function (A) {
    var FRAMES = 8;
    var PX = 41;
    var TINT = {
      1: ['#ffd0f2', '#ff7ccd', '#c73a9d'], 2: ['#e7d1ff', '#a874ff', '#6334c9'], 3: ['#ffe0b0', '#ff9b45', '#cf4f1f'],
      4: ['#ff9f96', '#ef4e5c', '#a91d4a'], 5: ['#a9c8ff', '#5277ee', '#2c369f'], 6: ['#e6a6ff', '#a744d8', '#5c1c8f'],
      7: ['#a9a3c9', '#625b8d', '#322b57'], 8: ['#9fb6c4', '#4e6a80', '#25364b'], 9: ['#c3988f', '#7d463f', '#401b25'],
      10: ['#f4f6ff', '#a5aed4', '#565c8c']
    };

    function angryEyes(g, x1, x2, y, r) {
      A.ell(g, x1, y, r, r * 1.1, '#fff', 2.6); A.ell(g, x2, y, r, r * 1.1, '#fff', 2.6);
      A.ell(g, x1 + r * 0.32, y + 1, r * 0.48, r * 0.58, '#2a1240'); A.ell(g, x2 + r * 0.22, y + 1, r * 0.48, r * 0.58, '#2a1240');
      A.shape(g, 'M' + (x1 - r) + ' ' + (y - r * 1.5) + ' L' + (x1 + r) + ' ' + (y - r * 0.7) + ' M' + (x2 + r) + ' ' + (y - r * 1.5) + ' L' + (x2 - r) + ' ' + (y - r * 0.7), null, 4.6);
    }

    function legs(g, f, y, color, xs) {
      for (var i = 0; i < xs.length; i++) {
        var a = f + (i % 2) * Math.PI;
        A.ell(g, xs[i] + Math.cos(a) * 9, y - Math.max(0, Math.sin(a)) * 10, 11, 7, color, 3.4);
      }
    }

    function jelly(g, f, c) {
      var q = Math.sin(f) * 5;
      legs(g,f,92,c[1],[30,70]);
      A.shape(g,'M25 47 Q3 37 5 12 L37 33 M65 32 L94 12 Q93 38 79 48','#fc5576',4);
      A.shape(g,'M10 20 L24 37 M88 21 L77 36',null,4,'#fff790');
      A.shape(g, 'M50 ' + (30 - q) + ' C76 ' + (30 - q) + ' ' + (90 + q) + ' 58 ' + (90 + q) + ' 76 C' + (90 + q) + ' 90 74 91 50 91 C26 91 ' + (10 - q) + ' 90 ' + (10 - q) + ' 76 C' + (10 - q) + ' 58 24 ' + (30 - q) + ' 50 ' + (30 - q) + ' Z', A.rad(g, 48, 58, 46, c), 4);
      A.shape(g, 'M50 ' + (30 - q) + ' Q48 ' + (20 - q) + ' 52 ' + (15 - q), null, 4);
      A.shape(g, 'M52 ' + (17 - q) + ' q4 -14 20 -11 q-3 14 -20 11 Z', '#7ee06c', 3.2);
      A.ell(g, 28, 46 - q, 6, 9, 'rgba(255,255,255,.55)');
      angryEyes(g, 42, 66, 56, 8);
      A.shape(g, 'M42 73 Q54 82 68 72 Q64 86 54 86 Q45 85 42 73 Z', '#6d1550', 3);
      A.shape(g, 'M49 76 L52 81 L56 77 Z', '#fff');
    }

    function mushroom(g, f, c) {
      A.shape(g,'M41 67 Q19 56 4 76 L20 75 L11 89 L41 79Z','#ef3056',4);
      legs(g, f, 91, '#e8b98c', [40, 60]);
      A.shape(g, 'M30 52 L72 52 C78 70 74 86 52 86 C28 86 24 70 30 52 Z', A.lin(g, 28, 0, 76, 0, ['#fff4df', '#efcfa4']), 4);
      angryEyes(g, 44, 65, 64, 7);
      A.shape(g, 'M47 78 Q54 73 62 78', null, 3.4);
      A.shape(g, 'M50 10 C80 10 96 36 92 50 C90 60 66 57 50 57 C34 57 10 60 8 50 C4 36 20 10 50 10 Z', A.rad(g, 46, 32, 46, c), 4);
      A.ell(g, 34, 30, 9, 7, '#fff4df'); A.ell(g, 62, 24, 7, 5.5, '#fff4df'); A.ell(g, 78, 43, 6.5, 5, '#fff4df'); A.ell(g, 18, 47, 5, 4, '#fff4df'); A.ell(g, 52, 45, 6, 4.4, '#fff4df');
    }

    function beetle(g, f, c) {
      A.shape(g,'M16 40 L9 5 L35 28 L47 -2 L58 29 L81 9 L73 45Z',A.lin(g,0,0,0,40,['#fff494','#ff6620','#8a1544']),4);
      legs(g, f, 90, c[2], [22, 40, 58, 74]);
      A.shape(g, 'M74 52 C92 48 100 62 96 74 C92 84 78 84 70 80 Z', A.rad(g, 84, 66, 18, [c[0], c[1]]), 3.8);
      A.shape(g, 'M86 50 Q90 38 98 38 M80 50 Q80 38 86 33', null, 3.6);
      A.shape(g, 'M8 80 C4 46 22 20 48 20 C74 20 86 48 82 80 Q46 90 8 80 Z', A.rad(g, 40, 48, 50, c), 4);
      A.shape(g, 'M46 21 L42 38 L52 50 L44 64 L50 84 M42 38 L26 44 L22 58 M52 50 L70 52', null, 6, '#ff5a1f');
      A.shape(g, 'M46 21 L42 38 L52 50 L44 64 L50 84 M42 38 L26 44 L22 58 M52 50 L70 52', null, 2.6, '#ffe36b');
      A.ell(g, 28, 32, 8, 4, 'rgba(255,255,255,.4)');
      A.ell(g, 86, 63, 6, 6.6, '#ffef7a', 2.6); A.ell(g, 88, 64, 2.6, 3.4, '#2a1240');
      A.shape(g, 'M78 55 L92 58', null, 4);
      A.shape(g, 'M84 76 L88 79 L92 75', null, 3);
    }

    function knight(g, f, c) {
      var s = Math.sin(f) * 7;
      legs(g,f,94,'#647fa5',[32,68]);
      A.shape(g, 'M22 54 C14 70 14 82 ' + (16 + s) + ' 92 L30 84 L' + (42 + s) + ' 93 L54 84 L' + (68 + s) + ' 93 L76 84 L' + (86 + s) + ' 90 C88 76 84 64 78 54 Z', A.lin(g, 0, 50, 0, 92, ['#8a4be0', '#35146e']), 4);
      A.shape(g, 'M50 12 C44 -2 60 -8 72 -4 C64 0 62 6 58 13 Z', '#ff4d6d', 3.4);
      A.shape(g, 'M24 62 L22 34 C22 6 78 6 78 34 L76 62 Q50 72 24 62 Z', A.lin(g, 22, 0, 80, 0, c), 4);
      A.shape(g, 'M50 13 L50 66', null, 3, '#6b72a6');
      A.shape(g, 'M29 36 L46 40 L46 48 L30 46 Z M71 36 L54 40 L54 48 L70 46 Z', '#1d0f3a', 2.6);
      A.ell(g, 39, 43, 4, 3, '#ff5d5d'); A.ell(g, 61, 43, 4, 3, '#ff5d5d'); A.ell(g, 39.6, 42.4, 1.6, 1.3, '#fff2a8'); A.ell(g, 61.6, 42.4, 1.6, 1.3, '#fff2a8');
      A.shape(g, 'M34 56 L34 61 M41 57 L41 63 M59 57 L59 63 M66 56 L66 61', null, 2.8, '#3a3f69');
      A.ell(g, 32, 24, 4, 8, 'rgba(255,255,255,.7)');
      g.save(); g.translate(0,s);
      A.shape(g,'M78 78 L82 27 L94 9 L98 29 L86 78Z','#88eaff',4);
      A.shape(g,'M70 62 L98 68',null,7,'#ffca25');
      g.restore();
      A.ell(g, 82, 70 + s, 7, 7, '#a5aed4', 3.2);
    }

    function drawEnemy(g, wave, f) {
      var c = TINT[A.clamp(wave, 1, 10)];
      if (wave >= 10) knight(g, f, c);
      else if (wave >= 7) beetle(g, f, c);
      else if (wave >= 4) mushroom(g, f, c);
      else jelly(g, f, c);
      if (wave < 4) {
        A.shape(g,'M17 69 Q18 83 34 85 M73 85 Q83 82 85 74',null,3,'#ffccec');
        A.ell(g,78,49,3,4,'#fff8d4');
      } else if (wave < 7) {
        A.shape(g,'M11 46 Q51 57 90 45 Q90 55 72 54 H30 Q12 55 11 46Z','rgba(46,15,73,.38)');
        A.shape(g,'M18 33 Q27 13 52 15',null,3.4,'rgba(255,255,242,.85)');
      } else if (wave < 10) {
        A.shape(g,'M17 55 Q21 31 38 28 M58 29 Q70 36 74 46',null,3.5,'#ffe7a9');
      }
    }

    A.enemySprite = function (wave, frame) {
      return A.sprite('enemy' + wave + '_' + frame, PX * 1.2, PX * 1.2, function (g) {
        A.sticker(g, PX * 1.2, PX * 1.2, '#fff2bd', 1.05, function (c) {
          c.scale(PX / 100, PX / 100);
          c.translate(10, 14);
          drawEnemy(c, wave, (frame / FRAMES) * A.TAU);
        });
      });
    };

    function enemiesLayer(ctx, v) {
      var fit = A.fit(), wave = Math.max(1, A.wave);
      for (var i = v.enemies.length - 1; i >= 0; i--) { // 앞선 적이 위로 오게
        var en = v.enemies[i];
        if (en.hp <= 0) continue;
        if (en.boss && A.drawBoss && A.has('boss')) continue; // 보스는 유닛 위에 그린다
        var big = en.boss ? 1.7 : 1;
        // 걸음은 시계가 아니라 진행도로: 느려지면 걸음도 느려지고 멈추면 멈춘다
        var steps = en.progress * 26 + en.id * 0.37;
        var frame = Math.floor((steps % 1) * FRAMES);
        var bob = A.reduced ? 0 : -Math.abs(Math.sin(steps * A.TAU)) * (wave < 4 ? 5 : 2.8);
        var x = A.X(en.x), y = A.Y(en.y) + 11;
        var dir = en.progress > 0.69 ? -1 : 1;
        var hit = A.now - (A.enemyHit[en.id] || -1e9);
        var grow = A.clamp(en.progress / 0.035, 0.25, 1);
        var spr = A.enemySprite(wave, frame);
        A.ell(ctx, x, y, 14 * fit * grow, 5 * fit * grow, 'rgba(50,20,40,.36)');
        ctx.save();
        ctx.translate(x + (hit < 120 ? Math.sin(hit) * 1.6 : 0), y + bob + 1);
        ctx.rotate(Math.sin(steps * Math.PI * 2) * 0.05);
        var squash = A.reduced ? 0 : .045 * Math.cos(steps*A.TAU) + .14 * Math.max(0,1-hit/125);
        ctx.scale(dir * fit * grow * big * (1+squash), fit * grow * big * (1-squash));
        // 상자 안 발밑: (10+50, 14+92)/120
        ctx.drawImage(spr, -spr.w * 0.5, -spr.h * 0.883, spr.w, spr.h);
        if (hit < 90) {
          ctx.globalAlpha = 0.8 * (1 - hit / 90);
          ctx.drawImage(A.white('enemy' + wave + '_' + frame, spr), -spr.w * 0.5, -spr.h * 0.883, spr.w, spr.h);
        }
        ctx.restore();
        var ratio = A.clamp(en.hp / en.maxHp, 0, 1);
        if (ratio < 1) {
          var by = y - 39 * fit;
          if (by < 3) by = y + 2; // 맨 윗길은 머리 위 자리가 없어 발밑에 둔다
          A.box(ctx, x - 16, by, 32, 6.4, 3.2, '#2a1a45');
          if (ratio > 0.03) A.box(ctx, x - 14.6, by + 1.4, 29.2 * ratio, 3.6, 1.8, ratio > 0.5 ? '#6cf25e' : ratio > 0.25 ? '#ffd23e' : '#ff5560');
        }
      }
    }

    return {
      own: { enemies: enemiesLayer },
      events: { 'defense:stateChanged': function (p) { if (p.reason === 'reset') A.enemyHit = {}; } }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
