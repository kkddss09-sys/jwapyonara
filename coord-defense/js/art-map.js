/*
 * [그림 조각 B] js/art-map.js — 계절별 지형·길·소환문(입구)·성(기지)·좌표 받침돌
 * 입력: art-core의 A(그리기 도구), 화면 상태 view(units·nukeZone·enabled 읽기만), A.lives·A.castleHit·A.season(없으면 기본 초원)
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

    // 계절마다 땅·길·나무·물·장식이 모두 다르다. A.season이 없으면(계절 조각을 빼면) 기본 초원
    var PAL = {
      base: { g: ['#c9f58c', '#7ddb78', '#3fb386'], tuftA: 'rgba(25,120,90,.42)', tuftB: 'rgba(245,255,190,.75)', side: '#7d5236', rim: '#c98f58', road: ['#fff0c8', '#f0cf96'], peb: ['#e2bb7c', '#fff6dc'], water: ['#a5f5ff', '#35a4ee'], bank: '#fff0c4', trees: ['green', 'pink', 'green', 'pink'], fl: ['#ff8fb8', '#ffffff', '#ffe066', '#c6a2ff'], arrow: 'rgba(176,116,66,.6)' },
      spring: { g: ['#e3f7a0', '#a2e07e', '#6cc48c'], tuftA: 'rgba(60,140,80,.4)', tuftB: 'rgba(255,240,250,.85)', side: '#8a5a52', rim: '#d59a84', road: ['#fff3e2', '#f6cfc0'], peb: ['#eab5a4', '#ffffff'], water: ['#c5f6ff', '#5fb9f2'], bank: '#ffe3ee', trees: ['pink', 'pink', 'pink', 'pink'], fl: ['#ff7fb2', '#ffffff', '#ffc4de', '#ff9ccb'], arrow: 'rgba(200,100,120,.6)' },
      summer: { g: ['#8ff05e', '#22b872', '#07818a'], tuftA: 'rgba(0,85,80,.45)', tuftB: 'rgba(230,255,120,.75)', side: '#b27a30', rim: '#eab14e', road: ['#fffbe2', '#ffe08a'], peb: ['#f0c052', '#ffffff'], water: ['#7dfff0', '#0a9be0'], bank: '#fff3b8', trees: ['palm', 'palm', 'palm', 'palm'], fl: ['#ffe23d', '#ff6b4a', '#ffe23d', '#ffffff'], arrow: 'rgba(200,125,30,.65)' },
      autumn: { g: ['#ffd968', '#e8953c', '#a94f30'], tuftA: 'rgba(120,50,20,.45)', tuftB: 'rgba(255,240,150,.7)', side: '#5a3426', rim: '#96603c', road: ['#f2d6b4', '#cfa074'], peb: ['#b98354', '#fbe9cf'], water: ['#8fd8e8', '#2f7fae'], bank: '#d9a066', trees: ['maple', 'gold', 'maple', 'gold'], fl: ['#ff5a2a', '#ffc02e', '#c9302c', '#ff8a2a'], arrow: 'rgba(110,60,30,.6)' },
      winter: { g: ['#ffffff', '#dcebfd', '#9fbfe8'], tuftA: 'rgba(110,150,205,.5)', tuftB: 'rgba(255,255,255,.95)', side: '#4c628f', rim: '#8ba4d2', road: ['#cfdcf5', '#a3b6dc'], peb: ['#8399c6', '#f7faff'], water: ['#f2feff', '#93cdf2'], bank: '#ffffff', trees: ['pine', 'pine', 'pine', 'pine'], fl: ['#ffffff', '#cfe4ff', '#ffffff', '#ffffff'], arrow: 'rgba(70,95,150,.65)' }
    };
    function pal() { return PAL[A.season] || PAL.base; }
    var LEAF = { pink: ['#fff0f6', '#ff9dc4', '#d95c95'], green: ['#d3ff93', '#54cb68', '#1f8a62'], maple: ['#ffd07a', '#f2542d', '#a3202a'], gold: ['#fff3a0', '#ffb52e', '#c96a14'] };

    function drawTree(g, x, y, s, tone) {
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 4, 1.5, 15, 5, 'rgba(20,30,60,.3)');
      if (tone === 'palm') {
        A.shape(g, 'M-3 0 C-1 -12 1 -20 5 -28 L9 -26 C5 -18 4 -10 4 0 Z', A.lin(g, -3, 0, 7, 0, ['#d99a55', '#8a5228']), 1.8);
        A.shape(g, 'M-1 -7 L4 -6 M1 -14 L6 -13 M3 -20 L7 -19', null, 1.2, '#6b3d1e');
        ['M7 -28 C-2 -40 -14 -36 -16 -24 C-9 -29 -1 -29 7 -28 Z', 'M7 -28 C14 -41 25 -36 26 -24 C20 -29 13 -30 7 -28 Z', 'M7 -28 C-3 -30 -11 -22 -9 -12 C-4 -19 1 -24 7 -28 Z', 'M7 -28 C16 -30 22 -21 20 -12 C16 -19 12 -24 7 -28 Z', 'M7 -28 C4 -38 6 -46 12 -46 C13 -39 11 -33 7 -28 Z'].forEach(function (d, i) {
          A.shape(g, d, A.lin(g, 0, -44, 0, -12, i < 2 || i > 3 ? ['#c4ff6a', '#1fa05a'] : ['#5fd66a', '#0f7a52']), 1.8);
        });
        A.ell(g, 4, -25, 3, 3, '#a8622c', 1.3); A.ell(g, 9.500, -24.500, 3, 3, '#c67a3a', 1.3);
      } else if (tone === 'pine') {
        A.box(g, -2.6, -7, 5.2, 7, 1, '#7a4a34', 1.6);
        [[-6, 14, 15], [-16, 11.5, 13], [-26, 8.5, 13]].forEach(function (t) {
          A.shape(g, 'M' + -t[1] + ' ' + t[0] + ' Q0 ' + (t[0] + 4) + ' ' + t[1] + ' ' + t[0] + ' L0 ' + (t[0] - t[2]) + ' Z', A.lin(g, -t[1], 0, t[1], 0, ['#5fc2a8', '#1d6b6e']), 1.8);
          A.shape(g, 'M' + -t[1] * 0.72 + ' ' + (t[0] - 4.2) + ' Q' + -t[1] * 0.3 + ' ' + (t[0] - 1) + ' 0 ' + (t[0] - 4) + ' Q' + t[1] * 0.35 + ' ' + (t[0] - 1) + ' ' + t[1] * 0.72 + ' ' + (t[0] - 4.2) + ' L0 ' + (t[0] - t[2]) + ' Z', '#ffffff');
        });
      } else {
        var c = LEAF[tone] || LEAF.green;
        A.shape(g, 'M-3.2 0 L-2.4 -14 L2.4 -14 L3.6 0 Z', A.lin(g, -3, 0, 3, 0, ['#c98a58', '#6e4128']), 1.8);
        A.shape(g, 'M0 -39 C10 -41 15 -32 12.500 -28 C19 -24 16 -12 7.500 -12.500 C4 -9.500 -4 -9.500 -7.500 -12.500 C-16 -12 -19 -24 -12.500 -28 C-15 -34 -8 -41 0 -39 Z', A.rad(g, 0, -24, 19, c), 2);
        A.shape(g,'M-14 -22 Q-12 -30 -6 -27 Q-4 -36 4 -33 Q12 -32 12 -25 Q6 -28 4 -23 Q-4 -29 -7 -21Z',A.lin(g,-11,-35,3,-22,[c[0],c[1]]));
        A.shape(g,'M-13 -20 Q-7 -14 -4 -20 Q1 -16 5 -20 Q9 -17 14 -22',null,1.7,c[2]);
        A.ell(g,6,-24,2,1.6,c[0]);
        A.ell(g,-10,-22,1.7,1.2,c[0]);
        A.shape(g, 'M-9 -16 Q-4 -12 0 -15 Q5 -11 9 -16', null, 1.5, c[2]);
        A.ell(g, -5, -32, 4.4, 2.8, 'rgba(255,255,255,.65)'); A.ell(g, 5, -27, 2.6, 1.6, 'rgba(255,255,255,.4)');
        if (tone === 'green' || !LEAF[tone]) { A.ell(g, 6, -21, 2, 2, '#ff6b6b', 0.9); A.ell(g, -6, -20, 2, 2, '#ff6b6b', 0.9); }
      }
      g.restore();
    }

    function drawRock(g, x, y, s) {
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 1, 1, 10, 3.4, 'rgba(20,30,60,.3)');
      A.shape(g, 'M-8 0 L-6 -6 L-1 -9 L5 -7 L8 0 Z', A.lin(g, -6, -9, 6, 0, ['#f3f5ff', '#8791be']), 1.7);
      A.shape(g, 'M-5 -5.4 L-1 -8 L3 -6.6 L0 -4 Z', 'rgba(255,255,255,.85)');
      if (A.season === 'winter') A.shape(g, 'M-7 -4 Q-4 -11 0 -10 Q6 -10 7 -4 Q3 -6 0 -4 Q-4 -6 -7 -4 Z', '#fff', 1.2);
      g.restore();
    }

    function drawBush(g, x, y, s) {
      var c = { spring: ['#ffd9ea', '#ff9cc6', '#c75f95'], summer: ['#a8ff66', '#1fae63', '#0a6f58'], autumn: ['#ffcf5c', '#e2662a', '#8f2f22'], winter: ['#ffffff', '#d7e8ff', '#8fb0de'] }[A.season] || ['#b9f580', '#46bd68', '#1f7d58'];
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      A.ell(g, 1, 1, 11, 3.4, 'rgba(20,30,60,.28)');
      A.shape(g, 'M-9 0 C-13 -6 -6 -11 -3 -8 C-1 -13 6 -12 6 -7 C12 -8 12 0 8 0 Z', A.rad(g, 0, -5, 11, c), 1.7);
      A.ell(g, -3, -5, 1.5, 1.5, '#ffe27a'); A.ell(g, 4, -4, 1.5, 1.5, '#ffe27a');
      g.restore();
    }

    // 계절마다 하나씩 있는 큰 장식 (봄 꽃수레·여름 파라솔·가을 호박·겨울 눈사람)
    function drawProp(g, x, y, s) {
      g.save(); g.translate(x, y); g.scale(s, s);
      A.ell(g, 1, 1, 13, 4, 'rgba(20,30,60,.3)');
      if (A.season === 'summer') {
        A.shape(g, 'M0 0 L2 -28', null, 4.4); A.shape(g, 'M0 0 L2 -28', null, 2, '#fff');
        A.shape(g, 'M-17 -19 C-14 -37 18 -37 20 -17 Q15 -22 10.500 -18 Q6 -23 1.500 -18.500 Q-4 -23 -8 -19 Q-13 -23 -17 -19 Z', '#ff5a5f', 2);
        A.shape(g, 'M-8 -19 Q-7 -31 2 -32 Q0 -25 1.500 -18.500 Q-4 -23 -8 -19 Z M10.500 -18 Q10 -28 2 -32 Q14 -31 20 -17 Q15 -22 10.500 -18 Z', '#fff');
        A.ell(g, 11, -3, 5, 5, A.rad(g, 11, -3, 5, ['#fff', '#ffd23e', '#ff7a3d']), 1.4);
      } else if (A.season === 'autumn') {
        [[7, -5, 7.5, 6], [-4, -6.500, 11, 8.5]].forEach(function (p) {
          A.ell(g, p[0], p[1], p[2], p[3], A.rad(g, p[0], p[1], p[2], ['#ffd07a', '#ff8a1f', '#c24a10']), 1.8);
          A.ell(g, p[0], p[1], p[2] * 0.45, p[3], null, 1.1, '#b8480f');
          A.shape(g, 'M' + p[0] + ' ' + (p[1] - p[3]) + ' q-1 -5 3 -6', null, 3, '#4f7a2c');
        });
      } else if (A.season === 'winter') {
        A.ell(g, 0, -8, 11, 9.5, A.rad(g, 0, -8, 11, ['#fff', '#eef5ff', '#a9c3e8']), 1.8);
        A.ell(g, 0, -23, 8, 7.6, A.rad(g, 0, -23, 8, ['#fff', '#f4f9ff', '#b4cbea']), 1.8);
        A.shape(g, 'M-8 -17.500 Q0 -13 8 -17.500 L8 -14.500 Q0 -10 -8 -14.500 Z M4 -14 L7 -7 L3 -7 Z', '#ff4d5e', 1.4);
        A.ell(g, -2.8, -24, 1.2, 1.4, A.INK); A.ell(g, 3, -24, 1.2, 1.4, A.INK); A.shape(g, 'M0 -22.500 L7 -21 L0 -20 Z', '#ff9a3d', 1);
        A.box(g, -7.5, -31, 15, 2.8, 1.2, A.INK); A.box(g, -5, -39, 10, 9, 1.5, '#4c3a86', 1.4); A.box(g, -5, -33.500, 10, 2, 0, '#ff4d5e');
      } else {
        [[-7, -7, '#ff7fb2'], [0, -12, '#ffe066'], [7, -7, '#c58bff']].forEach(function (p) {
          A.shape(g, 'M' + p[0] + ' 0 L' + p[0] + ' ' + p[1], null, 2, '#3f9d55');
          for (var i = 0; i < 5; i++) A.ell(g, p[0] + Math.cos(i * 1.257) * 3.4, p[1] - 3 + Math.sin(i * 1.257) * 3.4, 2.7, 2.7, p[2], 0.8);
          A.ell(g, p[0], p[1] - 3, 2.1, 2.1, '#fff3b0');
        });
      }
      g.restore();
    }

    // 성: 40×58 상자, 발밑 가운데가 (0,0). damage 0 멀쩡 · 1 금 감 · 2 무너지기 직전
    function drawCastle(g, damage, noShadow) {
      if (!noShadow) A.ell(g, 0, 0, 22, 6, 'rgba(20,40,50,.35)');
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
      if (A.season === 'winter') {
        A.shape(g, 'M-7 -47.500 L0 -60 L7 -47.500 Q3 -50 0 -47 Q-3 -50 -7 -47.500 Z', '#fff', 1.2);
        [-14, 14].forEach(function (x) { A.shape(g, 'M' + (x - 6) + ' -30.500 L' + x + ' -40 L' + (x + 6) + ' -30.500 Q' + (x + 2) + ' -33 ' + x + ' -30 Q' + (x - 3) + ' -33 ' + (x - 6) + ' -30.500 Z', '#fff', 1.1); });
      }
      // 금속 띠, 문짝, 방패 문장
      [-14,14].forEach(function(x){
        A.box(g,x-6,-27,12,3,1,'#ffc347',1.1);
        A.box(g,x-6,-6,12,5,1,A.lin(g,x-6,0,x+6,0,['#fff7d7','#b29491']),1);
        A.ell(g,x,-18,1.1,2.1,'#ffdc66');
      });
      A.shape(g,'M0 -10 V0 M-5 -7 H-2 M2 -7 H5 M-5 -2 H-2 M2 -2 H5',null,1.2,'#512c44');
      A.shape(g,'M-5 -24 L0 -26 L5 -24 Q6 -17 0 -14 Q-6 -17 -5 -24Z','#ffbf31',1.4);
      A.shape(g,'M-3 -23 L0 -24 L3 -23 L0 -17Z','#3782eb');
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
      [-1,1].forEach(function(side){
        g.save(); g.scale(side,1);
        A.shape(g,'M12 -10 L20 -18 L19 -5 L12 3Z','#653789',1.6);
        A.shape(g,'M14 -9 L19 -15 L16 -6Z','#fa8afa');
        A.box(g,10,8,11,7,1.5,A.lin(g,10,8,21,15,['#e4d2ff','#544076']),1.6);
        A.shape(g,'M15 0 L18 4 L15 8 L12 4Z','#70faff',1);
        g.restore();
      });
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
      var H = A.H, W = A.W, rnd = seeded(77), P = pal(), q = A.fit(), i, r, c;
      g.fillStyle = A.lin(g, 0, 0, W * 0.55, H, P.g);
      g.fillRect(-12, -12, W + 24, H + 24);
      // 둥근 언덕 얼룩으로 땅에 높낮이를 준다
      for (i = 0; i < 16; i++) {
        var hx = rnd() * W, hy = rnd() * H, hr = 26 + rnd() * 44;
        A.ell(g, hx, hy + 5, hr, hr * 0.5, 'rgba(20,40,70,.05)');
        A.ell(g, hx, hy, hr, hr * 0.5, 'rgba(255,255,255,.085)');
      }
      // 햇살이 닿는 잔디 둔덕과 낮은 잎층. 배경 캐시에 한 번만 그린다.
      for (i = 0; i < 54; i++) {
        var ux = rnd()*W, uy = rnd()*H, ur = 8 + rnd()*29;
        g.save(); g.translate(ux, uy); g.scale(1, 0.58);
        A.ell(g, 0, 0, ur, ur, A.rad(g, 0, 0, ur,
          [i%3 ? 'rgba(255,255,185,.3)' : 'rgba(21,48,82,.22)', 'rgba(255,255,255,0)']));
        g.restore();
      }
      for (i = 0; i < 90; i++) {
        g.save(); g.translate(rnd()*W, rnd()*H);
        var size = 0.4 + rnd()*0.8;
        g.scale(size,size);
        A.ell(g, 1, 1, 6, 1.7, 'rgba(25,46,62,.12)');
        A.shape(g,'M-5 0 Q-6 -4 -8 -5 Q-3 -5 -2 -2 Q-3 -7 1 -8 L1 -2 Q4 -6 7 -5 L4 0 Z',P.tuftA);
        A.shape(g,'M-4 -1 L-7 -5 L-2 -2 L0 -7 L0 -1',P.tuftB);
        g.restore();
      }
      for (i = 0; i < 65; i++) {
        var x = rnd() * W, y = rnd() * H;
        g.strokeStyle = i % 3 ? P.tuftA : P.tuftB;
        g.lineWidth = 1.4; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x - 2.4, y - 3.4); g.lineTo(x, y); g.lineTo(x + 0.3, y - 4.6); g.moveTo(x, y); g.lineTo(x + 2.6, y - 3.6); g.stroke();
      }
      // 물가
      var px = A.X(3.24), py = A.Y(1.5);
      A.ell(g, px, py + 3, 21, 14, 'rgba(20,40,80,.3)');
      A.ell(g, px, py, 20, 13.5, P.bank, 1.8);
      A.ell(g, px, py + 0.8, 16.5, 10.4, A.lin(g, 0, py - 10, 0, py + 10, P.water), 1.2, 'rgba(20,60,120,.55)');
      A.ell(g, px - 5, py - 3, 6, 1.8, 'rgba(255,255,255,.85)'); A.ell(g, px + 6, py + 4, 4, 1.3, 'rgba(255,255,255,.6)');
      if (A.season === 'winter') A.shape(g, 'M' + (px - 6) + ' ' + (py + 5) + ' l5 -4 l-1 -4 l5 -3 M' + (px - 1) + ' ' + (py + 1) + ' l8 2', null, 1.1, '#5f9fd0');
      else if (A.season === 'summer') { A.ell(g, px + 3, py + 1, 6, 4, null, 3.6, '#ff6b8f'); A.ell(g, px + 3, py + 1, 6, 4, null, 1, '#fff'); }
      else A.shape(g, 'M' + (px + 5) + ' ' + (py - 3) + ' a4.500 3 0 1 1 -1 2.300 Z', A.season === 'autumn' ? '#e8742c' : '#4cc46f', 1);
      // 길: 그림자 → 옆면(두께) → 테두리 → 윗면 → 밝은 결
      var x0 = A.X(0.22), x1 = A.X(3.68), y0 = A.Y(0.35), y1 = A.Y(3.65), w = Math.min(31, 27 * q);
      g.lineCap = 'round'; g.lineJoin = 'round';
      [[w + 12, 'rgba(20,30,70,.28)', 5], [w + 7, A.INK, 2.4], [w + 4, P.side, 2.4], [w + 4, P.rim, -0.6], [w, A.lin(g, 0, 0, W * 0.5, H, P.road), -0.6]].forEach(function (s) {
        g.save(); g.translate(0, s[2]); roadPath(g); g.lineWidth = s[0]; g.strokeStyle = s[1]; g.stroke(); g.restore();
      });
      // 세 줄 포석. 모서리는 같은 중심에서 부채꼴로 돌린다.
      function paving(x,y,angle,length) {
        g.save(); g.translate(x,y); g.rotate(angle);
        for (var row=-1; row<=1; row++) {
          var h = w * (row ? .26 : .48), top = row ? (row<0 ? -w/2 : .24*w) : -.24*w;
          var end = 0;
          while (end < length-.01) {
            var span = (row ? 9 : 17) + rnd()*6;
            if (length-end < span+6) span = length-end;
            var tone = P.road[rnd()>.65 ? 1 : 0];
            A.box(g,end,top,span,h,2,P.rim);
            A.box(g,end+.4,top+.3,span-.8,h-1,2,A.lin(g,end,top,end+4,top+h,[P.peb[1],tone,P.road[1]]));
            A.box(g,end+1.6,top+.65,span-3.2,1,.5,'rgba(255,255,255,.62)');
            if (!row && rnd()>.5) A.ell(g,end+span*.7,top+h*.65,1.8,.8,P.peb[0]);
            end += span;
          }
        }
        g.restore();
      }
      function bend(y,angle) {
        g.save(); g.translate(x1-13,y); g.rotate(angle);
        for (var j=0;j<4;j++) {
          g.beginPath(); g.moveTo(0,0); g.arc(0,0,13+w/2,j*Math.PI/8,(j+1)*Math.PI/8); g.closePath();
          g.fillStyle=A.lin(g,0,0,16,16,[P.road[1],P.road[0]]); g.fill();
          g.lineWidth=.85; g.strokeStyle=P.rim; g.stroke();
        }
        g.restore();
      }
      bend(y0+13,-Math.PI/2); bend(y1-13,0);
      paving(x0,y0,0,x1-x0-13);
      paving(x1,y0+13,Math.PI/2,y1-y0-26);
      paving(x0,y1,0,x1-x0-13);
      g.fillStyle = P.arrow;
      [[1.0, 0.35, 0], [2.0, 0.35, 0], [3.0, 0.35, 0], [3.68, 1.4, 1], [3.68, 2.6, 1], [2.9, 3.65, 2], [1.9, 3.65, 2], [1.0, 3.65, 2]].forEach(function (a) {
        g.save(); g.translate(A.X(a[0]), A.Y(a[1])); g.rotate(a[2] * Math.PI / 2); g.scale(1.25, 1.25);
        g.beginPath(); g.moveTo(-3, -5); g.lineTo(3, 0); g.lineTo(-3, 5); g.lineTo(-1, 0); g.closePath(); g.fill(); g.restore();
      });
      // 바닥에 흩어진 것: 봄 꽃잎·여름 꽃·가을 낙엽·겨울 눈더미
      for (i = 0; i < 64; i++) {
        var fx = rnd() * W, fy = rnd() * H, col = P.fl[i % 4], onRoad = Math.abs(fy - y0) < w * 0.6 || Math.abs(fy - y1) < w * 0.6 || Math.abs(fx - x1) < w * 0.6;
        if (A.season === 'winter') {
          if (!onRoad && i % 2) { A.ell(g, fx, fy + 1.4, 8, 3.2, 'rgba(90,130,190,.28)'); A.ell(g, fx, fy, 7.5, 3, '#fff'); }
        } else if (A.season === 'autumn' || (A.season === 'spring' && i % 2)) {
          g.save(); g.translate(fx, fy); g.rotate(i * 1.3);
          if (A.season === 'autumn') A.shape(g, 'M0 -4.500 L1.400 -1.600 L4.600 -1.800 L2.200 0.600 L3 4 L0 2.400 L-3 4 L-2.200 0.600 L-4.600 -1.800 L-1.400 -1.600 Z', col, 0.8, 'rgba(90,30,20,.7)');
          else A.shape(g, 'M0 3 C-3.500 0 -2 -3.500 0 -2 C2 -3.500 3.500 0 0 3 Z', col);
          g.restore();
        } else if (!onRoad && i < 34) {
          for (var p = 0; p < 5; p++) A.ell(g, fx + Math.cos(p * 1.257) * 2.1, fy + Math.sin(p * 1.257) * 2.1, 1.6, 1.6, col, 0.4, 'rgba(60,30,60,.4)');
          A.ell(g, fx, fy, 1.4, 1.4, '#ffb02e');
        }
      }
      // 겨울: 길 가장자리에 쌓인 눈
      if (A.season === 'winter') {
        for (x = 18; x < x1; x += 13) {
          A.ell(g, x, y0 + w * 0.62 + 2, 9, 3.6, '#fff', 0.8, 'rgba(90,120,180,.45)');
          if (x > 58) A.ell(g, x, y1 - w * 0.62 - 1, 9, 3.6, '#fff', 0.8, 'rgba(90,120,180,.45)');
        }
      }
      // 나무·바위 (길과 받침 사이 빈 곳만)
      var T = P.trees;
      drawTree(g, A.X(0.17), A.Y(1.5), 0.95 * q, T[0]);
      drawTree(g, A.X(0.2), A.Y(2.2), 0.82 * q, T[1]);
      drawBush(g, A.X(0.16), A.Y(2.56), 0.9 * q);
      drawTree(g, A.X(3.3), A.Y(2.42), 0.95 * q, T[3]);
      drawProp(g, A.X(3.22), A.Y(3.14), 0.92 * q);
      drawRock(g, A.X(3.2), A.Y(1.02), 0.9 * q);
      if (W - x1 - w / 2 > 10) { drawBush(g, A.X(3.96), A.Y(1.2), 0.6); drawRock(g, A.X(3.96), A.Y(2.2), 0.7); drawBush(g, A.X(3.96), A.Y(3.0), 0.6); }
      // 받침돌 16개 (좌표 이름을 새김)
      for (r = 0; r < 4; r++) {
        for (c = 0; c < 4; c++) {
          var s = A.slot(c, r);
          g.save(); g.translate(s.x, s.y + 9); g.scale(q, q);
          A.ell(g,2,6,24,11,'rgba(28,39,56,.23)');
          A.ell(g,0,3,21,10.4,A.lin(g,-21,0,21,0,['#66717e','#c2c8c5','#778298','#47516e']),1.4,'#374657');
          A.ell(g,0,-.6,21,10.2,A.lin(g,0,-11,0,10,['#fffde2','#c4ccc8','#fff8cf']),1.1,'#566275');
          A.ell(g,0,-.8,16.6,7.6,A.lin(g,0,-8,0,7,['#7c909b','#bfd0ce','#e3e7d5']),1,'#778393');
          for (var j=0;j<8;j++) {
            var angle=j*Math.PI/4;
            A.ell(g,18.6*Math.cos(angle),-.6+8.8*Math.sin(angle),1.25,.8,j%2?'#87939e':'#ffcf58',.55,'#8b785e');
          }
          A.text(g,'ABCD'[c]+(r+1),0,.6,8,'#eef3dd');
          A.text(g,'ABCD'[c]+(r+1),0,-.3,8,'#667686');
          g.restore();
        }
      }
      // 햇빛과 가장자리 그늘
      g.fillStyle = A.lin(g, 0, 0, W * 0.7, H, ['rgba(255,255,230,.24)', 'rgba(255,255,255,0)', 'rgba(30,10,80,.16)']);
      g.fillRect(-12, -12, W + 24, H + 24);
    }

    A.drawCastle = drawCastle;
    A.drawTree = drawTree;
    A.drawProp = drawProp;
    A.seasonTrees = function () { return pal().trees; };

    var groundKey = '';
    function mapLayer(ctx, v) {
      var pad = 12, key = 'ground' + Math.round(A.H) + (A.season || '');
      if (key !== groundKey) { if (groundKey) A.drop(groundKey); groundKey = key; }
      var bg = A.sprite(key, A.W + pad * 2, A.H + pad * 2, function (g) {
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
      var gf = Math.max(1, A.fit() * 1.09), gate = A.sprite('gate', 46, 52, function (g) { A.sticker(g, 46, 52, '#ffe3ff', 1, function (c) { c.translate(23, 31); drawGate(c); }); });
      var gx = Math.max(A.X(0.22), 22 * gf), gy = Math.max(27 * gf, A.Y(0.35));
      ctx.drawImage(gate, gx - 23 * gf, gy - 32 * gf, 46 * gf, 52 * gf);
      ctx.save();
      ctx.translate(gx, gy - 1);
      ctx.globalAlpha = .38;
      ctx.drawImage(A.puff('#eb71ff'),-15*gf,-15*gf,30*gf,30*gf);
      ctx.globalAlpha = 1;
      ctx.rotate(now / 500);
      ctx.strokeStyle = 'rgba(255,225,255,.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 7 * gf, 0, 2.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 7 * gf, 3.1, 5.4); ctx.stroke();
      ctx.restore();

      // 성 (체력에 따라 손상 그림)
      var dmg = A.lives <= 3 ? 2 : A.lives <= 6 ? 1 : 0;
      var ck = 'castle' + dmg + (A.season === 'winter' ? 'w' : ''), cf = A.clamp(A.fit() * 1.08, 1, 1.24);
      var castle = A.sprite(ck, 50, 72, function (g) { A.sticker(g, 50, 72, '#fff6d0', 1.1, function (c) { c.translate(25, 64); drawCastle(c, dmg, true); }); });
      // A4 글자가 오른쪽 첨탑에 가리지 않도록 넓이를 제한한다.
      var castleWidth = Math.min(1.03, cf * 1.06);
      var cx = 23.5 * castleWidth, cy = Math.min(A.H - 5, A.Y(3.65) + 13);
      var hit = now - A.castleHit;
      var wob = hit < 380 ? Math.sin(hit * 0.06) * 3 * (1 - hit / 380) : 0;
      ctx.save();
      ctx.translate(cx + wob, cy);
      ctx.scale(castleWidth, cf);
      A.ell(ctx, 2, 1, 23, 6.5, 'rgba(20,25,60,.38)');
      ctx.drawImage(castle, -25, -64, 50, 72);
      if (hit < 130) { ctx.globalAlpha = 0.7; ctx.drawImage(A.white(ck, castle), -25, -64, 50, 72); ctx.globalAlpha = 1; }
      // 펄럭이는 깃발
      var f = Math.sin(now / 170) * 1.6;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -68); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -68);
      ctx.quadraticCurveTo(5, -70 + f, 15, -66 - f);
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
