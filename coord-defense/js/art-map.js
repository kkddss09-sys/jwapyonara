/*
 * [그림 조각 B] js/art-map.js — 초원 지형·자갈길·소환문(입구)·성(기지)·좌표 받침돌
 * 입력: art-core의 A(그리기 도구), 화면 상태 view(units·nukeZone·enabled 읽기만), A.lives·A.castleHit
 * 출력: map·slots 층 그림, 다른 조각이 쓰는 A.drawCastle(g, 손상단계)·A.drawTree
 * 켜고 끄기: index.html에서 이 줄을 지우면 어두운 기본 지도로 돌아간다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('map', function (A) {
    var INK = A.INK;

    // 늘 같은 자리에 풀·꽃이 나오게 하는 고정 난수
    function seeded(s) {
      return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    }

    function drawTree(g, x, y, s, tone) {
      var c = tone === 'pink' ? ['#ffd3e2', '#ff9dc0', '#e0699a'] : ['#b9f27c', '#5fcf6a', '#2b9a67'];
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 1, 1, 13, 4.5, 'rgba(20,50,50,.28)');
      A.shape(g, 'M-3 0 L-2.4 -13 L2.4 -13 L3.4 0 Z', '#9a6440', 1.8);
      A.shape(g, 'M0 -37 C9 -39 13 -31 11 -27 C17 -24 15 -13 7 -13 C4 -10 -4 -10 -7 -13 C-15 -13 -17 -24 -11 -27 C-13 -33 -7 -39 0 -37 Z', A.rad(g, 0, -23, 17, c), 2);
      A.ell(g, -4.5, -30, 3.6, 2.4, 'rgba(255,255,255,.5)');
      if (tone !== 'pink') { A.ell(g, 5, -20, 1.9, 1.9, '#ff6b6b', 0.9); A.ell(g, -5, -19, 1.9, 1.9, '#ff6b6b', 0.9); }
      g.restore();
    }

    function drawRock(g, x, y, s) {
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 0, 1, 9, 3, 'rgba(20,50,50,.25)');
      A.shape(g, 'M-8 0 L-6 -6 L-1 -9 L5 -7 L8 0 Z', A.lin(g, 0, -9, 0, 0, ['#e8ecff', '#9aa3c9']), 1.7);
      A.shape(g, 'M-5 -5.4 L-1 -8 L3 -6.6 L0 -4 Z', 'rgba(255,255,255,.75)');
      g.restore();
    }

    function drawBush(g, x, y, s) {
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 0, 1, 10, 3, 'rgba(20,50,50,.25)');
      A.shape(g, 'M-9 0 C-13 -6 -6 -11 -3 -8 C-1 -13 6 -12 6 -7 C12 -8 12 0 8 0 Z', A.rad(g, 0, -5, 11, ['#a4ec7a', '#46bd68', '#268a60']), 1.7);
      A.ell(g, -3, -5, 1.4, 1.4, '#ffe27a'); A.ell(g, 4, -4, 1.4, 1.4, '#ffe27a');
      g.restore();
    }

    // 성: 40×58 상자, 발밑 가운데가 (0,0). damage 0 멀쩡 · 1 금 감 · 2 무너지기 직전
    function drawCastle(g, damage) {
      A.ell(g, 0, 0, 22, 6, 'rgba(20,40,50,.35)');
      var wall = A.lin(g, -18, 0, 18, 0, ['#fffaf0', '#f3e2cb', '#cfae98']);
      // 뒤 높은 탑
      A.box(g, -7, -44, 14, 26, 1, wall, 2);
      A.shape(g, damage > 1 ? 'M-10 -43 L-3 -56 L1 -50 L5 -53 L10 -43 Z' : 'M-10 -43 L0 -60 L10 -43 Z', A.lin(g, -8, 0, 8, 0, ['#ff9a86', '#f0566a', '#b8315f']), 2);
      A.box(g, -2.2, -38, 4.4, 7, 2.2, '#4b3b78', 1.2);
      // 양쪽 탑
      [-14, 14].forEach(function (x) {
        A.box(g, x - 6, -28, 12, 27, 1, wall, 2);
        A.shape(g, 'M' + (x - 8.5) + ' -27 L' + x + ' -40 L' + (x + 8.5) + ' -27 Z', A.lin(g, x - 8, 0, x + 8, 0, ['#8fdcff', '#4a93f0', '#3458b8']), 2);
        A.box(g, x - 1.8, -21, 3.6, 6, 1.8, '#4b3b78', 1.1);
      });
      // 앞벽과 문
      A.shape(g, 'M-10 0 L-10 -21 L-6 -21 L-6 -18 L-2 -18 L-2 -21 L2 -21 L2 -18 L6 -18 L6 -21 L10 -21 L10 0 Z', wall, 2);
      A.shape(g, 'M-6 0 L-6 -8 Q0 -15 6 -8 L6 0 Z', A.lin(g, 0, -12, 0, 0, ['#b8733f', '#7a4427']), 1.8);
      g.fillStyle = '#ffd75e';
      A.ell(g, 3, -5, 1.1, 1.1, '#ffd75e');
      if (damage > 0) {
        A.shape(g, 'M-15 -24 L-12 -18 L-16 -13 L-13 -8 M15 -20 L12 -15 L16 -10', null, 1.3, '#6b4b63');
        A.shape(g, 'M-3 -34 L1 -30 L-2 -26', null, 1.2, '#6b4b63');
      }
      if (damage > 1) {
        A.shape(g, 'M9 0 L12 -7 L18 -5 L20 0 Z', '#d9bfae', 1.4);
        A.shape(g, 'M-20 0 L-16 -5 L-11 0 Z', '#d9bfae', 1.4);
      }
    }

    // 소환문: 돌 아치 + 보랏빛 소용돌이
    function drawGate(g) {
      A.ell(g, 0, 14, 19, 5, 'rgba(20,40,50,.35)');
      A.shape(g, 'M-12 14 L-12 -4 C-12 -18 12 -18 12 -4 L12 14 Z', A.rad(g, 0, 0, 17, ['#f6c9ff', '#9a55ea', '#381a78']));
      for (var i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(0, 0, 3 + i * 3.4, i * 2.1, i * 2.1 + 4);
        g.lineWidth = 1.5;
        g.strokeStyle = 'rgba(255,235,255,' + (0.8 - i * 0.18) + ')';
        g.stroke();
      }
      A.shape(g, 'M-18 14 L-18 -4 C-18 -26 18 -26 18 -4 L18 14 L11 14 L11 -4 C11 -15 -11 -15 -11 -4 L-11 14 Z', A.lin(g, -16, -18, 16, 14, ['#c9d2f5', '#8c93c4', '#5d5f96']), 2);
      A.shape(g, 'M-18 2 L-11 2 M11 2 L18 2 M-14 -13 L-9 -8 M14 -13 L9 -8 M0 -20 L0 -12.5', null, 1.2, '#4c4a7d');
      A.shape(g, 'M0 -24 L4 -18 L0 -12 L-4 -18 Z', '#ff7ad1', 1.6);
      A.ell(g, -1.2, -19.6, 1, 1.4, '#fff');
    }

    function roadPath(g) {
      var x0 = A.X(0.22), x1 = A.X(3.68), y0 = A.Y(0.35), y1 = A.Y(3.65), r = 13;
      g.beginPath();
      g.moveTo(x0, y0);
      g.arcTo(x1, y0, x1, y1, r);
      g.arcTo(x1, y1, x0, y1, r);
      g.lineTo(x0, y1);
    }

    function drawGround(g) {
      var H = A.H, W = A.W, rnd = seeded(77);
      g.fillStyle = '#6fce7c';
      g.fillRect(-12, -12, W + 24, H + 24);
      g.fillStyle = A.lin(g, 0, 0, W * 0.4, H, ['#a5e878', '#74d47c', '#48b98a']);
      g.fillRect(-12, -12, W + 24, H + 24);
      // 좌표 모눈 (옅은 풀색 체크)
      for (var r = 0; r < 9; r++) {
        for (var c = 0; c < 12; c++) {
          if ((r + c) % 2) continue;
          g.fillStyle = 'rgba(255,255,255,.075)';
          g.fillRect(c * 31 - 9, r * (H / 8) - 6, 31, H / 8);
        }
      }
      for (var i = 0; i < 90; i++) {
        var x = rnd() * W, y = rnd() * H;
        g.strokeStyle = i % 3 ? 'rgba(30,125,95,.38)' : 'rgba(240,255,190,.6)';
        g.lineWidth = 1.2;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x - 2, y - 3); g.lineTo(x, y); g.lineTo(x + 2, y - 3.4);
        g.stroke();
      }
      // 연못
      var px = A.X(3.24), py = A.Y(1.52);
      A.ell(g, px, py + 1.5, 17, 11.5, '#3b8f74');
      A.ell(g, px, py, 16, 10.5, '#fff0c4', 1.6, '#4d8f70');
      A.ell(g, px, py + 0.6, 13, 8, A.lin(g, 0, py - 8, 0, py + 8, ['#8ff0ff', '#3aa9ee']));
      A.ell(g, px - 4, py - 2, 4.5, 1.4, 'rgba(255,255,255,.75)');
      A.ell(g, px + 5, py + 3, 3, 1, 'rgba(255,255,255,.55)');
      A.shape(g, 'M' + (px + 4) + ' ' + (py - 3) + ' a4 2.6 0 1 1 -1 2 Z', '#4cc46f', 1);
      // 길: 그림자 → 테두리 → 옆면 → 윗면
      g.lineCap = 'round';
      g.lineJoin = 'round';
      [[34, 'rgba(25,85,75,.35)', 3], [31, '#7d5236', 1.5], [28, '#c98f58', 0.8], [24.5, '#f7e0ae', 0]].forEach(function (s) {
        g.save();
        g.translate(0, s[2]);
        roadPath(g);
        g.lineWidth = s[0];
        g.strokeStyle = s[1];
        g.stroke();
        g.restore();
      });
      // 자갈
      var x0 = A.X(0.22), x1 = A.X(3.68), y0 = A.Y(0.35), y1 = A.Y(3.65);
      var len1 = x1 - x0, len2 = y1 - y0;
      for (i = 0; i < 100; i++) {
        var d = rnd() * (len1 * 2 + len2), off = (rnd() - 0.5) * 18, sx, sy;
        if (d < len1) { sx = x0 + d; sy = y0 + off; } else if (d < len1 + len2) { sx = x1 + off; sy = y0 + d - len1; } else { sx = x1 - (d - len1 - len2); sy = y1 + off; }
        A.ell(g, sx, sy + 0.7, 1.6 + rnd() * 2.2, 1.1 + rnd() * 1.2, 'rgba(160,105,60,.42)');
        A.ell(g, sx, sy, 1.5 + rnd() * 1.8, 1 + rnd(), i % 4 ? '#eccb90' : '#fff3d2');
      }
      // 진행 방향 화살 무늬
      g.fillStyle = 'rgba(176,116,66,.55)';
      [[0.95, 0.35, 0], [2.0, 0.35, 0], [3.0, 0.35, 0], [3.68, 1.4, 1], [3.68, 2.6, 1], [2.9, 3.65, 2], [1.9, 3.65, 2], [1.0, 3.65, 2]].forEach(function (a) {
        g.save();
        g.translate(A.X(a[0]), A.Y(a[1]));
        g.rotate(a[2] * Math.PI / 2);
        g.beginPath();
        g.moveTo(-3, -5); g.lineTo(3, 0); g.lineTo(-3, 5); g.lineTo(-1, 0);
        g.closePath();
        g.fill();
        g.restore();
      });
      // 꽃
      for (i = 0; i < 26; i++) {
        var fx = rnd() * W, fy = rnd() * H;
        if (Math.abs(fy - y0) < 19 || Math.abs(fy - y1) < 19 || Math.abs(fx - x1) < 19) continue;
        var col = ['#ff8fb8', '#fff', '#ffe066', '#c6a2ff'][i % 4];
        for (var p = 0; p < 5; p++) A.ell(g, fx + Math.cos(p * 1.257) * 1.7, fy + Math.sin(p * 1.257) * 1.7, 1.25, 1.25, col);
        A.ell(g, fx, fy, 1.1, 1.1, '#ffb02e');
      }
      // 나무·바위 (길과 받침 사이 빈 곳만)
      drawTree(g, A.X(0.17), A.Y(1.4), 0.86);
      drawTree(g, A.X(0.2), A.Y(2.05), 0.74, 'pink');
      drawBush(g, A.X(0.16), A.Y(2.4), 0.8);
      drawTree(g, A.X(3.3), A.Y(2.42), 0.86, 'pink');
      drawTree(g, A.X(3.18), A.Y(3.2), 0.86);
      drawBush(g, A.X(3.36), A.Y(3.24), 0.66);
      drawRock(g, A.X(3.22), A.Y(1.02), 0.8);
      drawBush(g, A.X(3.95), A.Y(1.2), 0.62);
      drawRock(g, A.X(3.94), A.Y(2.2), 0.7);
      drawBush(g, A.X(3.95), A.Y(3.05), 0.62);
      // 받침돌 16개 (좌표 이름을 새김)
      for (r = 0; r < 4; r++) {
        for (c = 0; c < 4; c++) {
          var s = A.slot(c, r), y2 = s.y + 9;
          A.ell(g, s.x, y2 + 4.5, 23, 10.5, 'rgba(25,85,75,.32)');
          A.ell(g, s.x, y2 + 2.6, 21, 9.8, '#7079ad', 1.8);
          A.ell(g, s.x, y2, 21, 9.6, A.lin(g, 0, y2 - 9, 0, y2 + 9, ['#ffffff', '#d3daf6']), 1.8);
          A.ell(g, s.x, y2, 16, 6.8, null, 1.1, '#a9b3dd');
          A.text(g, 'ABCD'[c] + (r + 1), s.x, y2 + 0.4, 8.5, '#7f89ba');
        }
      }
    }

    A.drawCastle = drawCastle;
    A.drawTree = drawTree;

    function mapLayer(ctx, v) {
      var pad = 12;
      var bg = A.sprite('ground' + Math.round(A.H), A.W + pad * 2, A.H + pad * 2, function (g) {
        g.translate(pad, pad);
        drawGround(g);
      });
      ctx.drawImage(bg, -pad, -pad, bg.w, bg.h);
      if (!v.enabled) {
        ctx.fillStyle = 'rgba(30,20,70,.72)';
        ctx.fillRect(-pad, -pad, bg.w, bg.h);
      }
    }

    function slotsLayer(ctx, v) {
      var now = A.now;
      // 소환문
      var gate = A.sprite('gate', 44, 50, function (g) { g.translate(22, 30); drawGate(g); });
      var gx = A.X(0.22), gy = A.Y(0.35);
      ctx.drawImage(gate, gx - 22, gy - 31, 44, 50);
      ctx.save();
      ctx.translate(gx, gy - 1);
      ctx.rotate(now / 500);
      ctx.strokeStyle = 'rgba(255,225,255,.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, 2.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 7, 3.1, 5.4); ctx.stroke();
      ctx.restore();

      // 성 (체력에 따라 손상 그림)
      var dmg = A.lives <= 3 ? 2 : A.lives <= 6 ? 1 : 0;
      var castle = A.sprite('castle' + dmg, 50, 72, function (g) { g.translate(25, 64); drawCastle(g, dmg); });
      var cx = A.X(0.22) + 2, cy = A.Y(3.65) + 13;
      var hit = now - A.castleHit;
      var wob = hit < 380 ? Math.sin(hit * 0.06) * 3 * (1 - hit / 380) : 0;
      ctx.save();
      ctx.translate(cx + wob, cy);
      ctx.drawImage(castle, -25, -64, 50, 72);
      if (hit < 130) { ctx.globalAlpha = 0.7; ctx.drawImage(A.white('castle' + dmg, castle), -25, -64, 50, 72); ctx.globalAlpha = 1; }
      // 펄럭이는 깃발
      var f = Math.sin(now / 170) * 1.6;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -68); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -68);
      ctx.quadraticCurveTo(5, -70 + f, 10, -66 - f);
      ctx.quadraticCurveTo(5, -64 + f, 0, -62);
      ctx.closePath();
      ctx.fillStyle = '#ffd24a';
      ctx.fill();
      ctx.lineWidth = 1.1;
      ctx.stroke();
      // 위험할 때 연기
      if (dmg === 2) {
        var smoke = A.puff('#6d6480');
        for (var i = 0; i < 3; i++) {
          var t = ((now / 1500) + i / 3) % 1;
          ctx.globalAlpha = 0.55 * (1 - t);
          var sz = 8 + t * 14;
          ctx.drawImage(smoke, -sz / 2 + Math.sin(t * 5 + i) * 4, -48 - t * 26 - sz / 2, sz, sz);
        }
      }
      ctx.restore();

      // 핵 조각이 없을 때만 간단한 붉은 표시
      if (v.nukeZone && !A.has('nuke')) {
        for (var r = 0; r < v.nukeZone.size; r++) {
          for (var c = 0; c < v.nukeZone.size; c++) {
            var s = A.slot(v.nukeZone.col + c, v.nukeZone.row + r);
            A.ell(ctx, s.x, s.y + 9, 22, 10.5, 'rgba(255,60,60,.5)', 2, '#ff2d3d');
          }
        }
      }
    }

    return { own: { map: mapLayer, slots: slotsLayer } };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
