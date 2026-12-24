/*
 * [그림 조각 L] js/art-job.js — 지휘관 3명의 얼굴 그림
 * 입력: art-core의 A(그리기 도구), 직업 id(commander.js)
 * 출력: A.drawJob(g, id) — 100×100 상자 · 화면(rpg-ui)은 art.draw.job으로 부른다
 * 켜고 끄기: index.html에서 이 줄을 지우면 직업 카드에 그림 없이 글자만 나온다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('job', function (A) {
    function face(g, hair, skin) {
      A.shape(g, 'M20 52 C16 22 84 22 80 52 L80 66 L20 66 Z', hair, 3.6);
      A.shape(g, 'M50 34 C70 34 77 46 76 58 C74 74 62 80 50 80 C38 80 26 74 24 58 C23 46 30 34 50 34 Z', A.rad(g, 47, 52, 32, ['#fff0dc', skin, '#eab088']), 3.6);
      [38, 62].forEach(function (x) { A.ell(g, x, 59, 5, 6.4, '#241640'); A.ell(g, x - 1.5, 56.500, 2, 2.4, '#fff'); });
      A.ell(g, 30, 67, 4.4, 2.8, 'rgba(255,100,110,.5)'); A.ell(g, 70, 67, 4.4, 2.8, 'rgba(255,100,110,.5)');
    }
    function body(g, c) { A.shape(g, 'M12 102 C14 82 32 76 50 76 C68 76 86 82 88 102 Z', c, 3.8); }

    var DRAW = {
      gunner: function (g) {
        body(g, A.lin(g, 0, 76, 0, 100, ['#ff8a6b', '#c22a3f'])); A.shape(g, 'M50 78 L50 100', null, 3, '#ffd45c'); A.ell(g, 34, 90, 3, 3, '#ffd45c'); A.ell(g, 66, 90, 3, 3, '#ffd45c');
        face(g, '#7a3b22', '#ffd9b0');
        A.shape(g, 'M42 70 Q51 77 60 69', null, 3); A.shape(g, 'M30 50 L45 52 M70 50 L55 52', null, 3.6, '#5a2814');
        A.shape(g, 'M17 40 C16 8 84 8 83 40 Q50 28 17 40 Z', A.lin(g, 0, 10, 0, 40, ['#ff8a6b', '#d9304a']), 3.8);
        A.shape(g, 'M14 41 Q50 26 88 41 Q88 48 82 47 Q50 34 20 47 Q13 48 14 41 Z', '#7d1a33', 3.2);
        [38, 62].forEach(function (x) { A.ell(g, x, 28, 10, 9, '#ffd45c', 3); A.ell(g, x, 28, 6.4, 5.6, '#8fe3ff', 1.8); A.ell(g, x - 2, 26, 2, 1.6, '#fff'); });
        A.ell(g, 88, 84, 12, 12, '#3b3558', 3.4); A.ell(g, 84, 80, 3.4, 3, '#a9a3d0'); A.shape(g, 'M94 74 Q100 68 98 62', null, 3, '#d9b98a'); A.star(g, 98, 60, 7, 0.45, 6); g.fillStyle = '#ffdf4a'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#ff6a2b'; g.stroke();
      },
      summoner: function (g) {
        body(g, A.lin(g, 0, 76, 0, 100, ['#b98cff', '#5b2fb8'])); A.shape(g, 'M36 78 L50 92 L64 78', null, 3.4, '#ffe14d');
        A.shape(g, 'M20 50 C10 66 14 84 22 88 M80 50 C90 66 86 84 78 88', null, 13); A.shape(g, 'M20 50 C10 66 14 84 22 88 M80 50 C90 66 86 84 78 88', null, 7, '#ff9dc0');
        face(g, '#ff9dc0', '#ffe0c4');
        A.shape(g, 'M42 69 Q50 79 59 69 Z', '#a8304f', 2.6);
        A.shape(g, 'M22 38 C34 20 40 2 62 -8 C60 4 72 8 78 38 Z', A.lin(g, 22, 0, 78, 0, ['#a574ff', '#5b2fb8']), 3.8);
        A.shape(g, 'M8 42 Q50 20 92 42 Q90 50 82 48 Q50 32 18 48 Q10 50 8 42 Z', '#7a46dd', 3.4);
        // 네잎클로버
        [[45, 20], [55, 20], [45, 29], [55, 29]].forEach(function (p) { A.ell(g, p[0], p[1], 5.6, 5, '#6fe07a', 2); }); A.ell(g, 50, 24.5, 2.4, 2.4, '#ffe14d');
        A.shape(g, 'M88 100 L92 68', null, 7); A.shape(g, 'M88 100 L92 68', null, 3.2, '#ffd9a0'); A.star(g, 93, 60, 12, 0.5, 5, 0.2); g.fillStyle = '#ffe14d'; g.fill(); g.lineWidth = 3; g.strokeStyle = A.INK; g.stroke();
      },
      tactician: function (g) {
        A.shape(g, 'M90 102 L84 18', null, 7); A.shape(g, 'M90 102 L84 18', null, 3.2, '#e8d2a8');
        A.shape(g, 'M85 20 C96 14 102 28 114 20 L112 46 C102 52 98 38 87 46 Z', '#ffd23e', 3.2);
        body(g, A.lin(g, 0, 76, 0, 100, ['#6fd68c', '#1f7a54'])); A.shape(g, 'M24 82 L64 101', null, 6, '#ffe7a8');
        face(g, '#2d2a4a', '#ffdcb8');
        A.shape(g, 'M42 70 Q52 74 60 68', null, 3); A.shape(g, 'M29 49 L45 53 M71 49 L55 53', null, 4, '#2d2a4a');
        A.shape(g, 'M16 42 C10 18 46 6 74 14 C92 18 90 34 82 42 Q50 30 16 42 Z', A.lin(g, 0, 10, 0, 42, ['#7fe09a', '#26845a']), 3.8);
        A.shape(g, 'M16 42 Q50 28 83 42 L82 48 Q50 35 17 48 Z', '#15523c', 3); A.star(g, 34, 24, 8, 0.5, 5); g.fillStyle = '#ffe14d'; g.fill(); g.lineWidth = 2.4; g.strokeStyle = A.INK; g.stroke();
      }
    };
    A.drawJob = function (g, id) { if (DRAW[id]) DRAW[id](g); };
    return {};
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
