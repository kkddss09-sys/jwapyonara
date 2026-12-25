/*
 * [그림 조각 I] js/art-hero.js — 캐릭터 10종의 모습 (모두 이 파일에서 새로 그림)
 * 입력: art-core의 A(그리기 도구), 캐릭터 id(hero-data.js), 눈감음 여부
 * 출력: A.drawHero(g, id, 눈감음) — 100×100 상자, 발밑 y=91, 오른쪽을 봄 · A.hasHero(id)
 * 켜고 끄기: index.html에서 이 줄을 지우면 art-unit의 단계별 옛 캐릭터가 대신 나온다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('hero', function (A) {
    function eyes(g, x1, x2, y, r, shut, color) {
      if (shut) {
        A.shape(g, 'M' + (x1 - r) + ' ' + y + ' q' + r + ' ' + r + ' ' + r * 2 + ' 0 M' + (x2 - r) + ' ' + y + ' q' + r + ' ' + r + ' ' + r * 2 + ' 0', null, 3);
        return;
      }
      r *= 1.13;
      [x1, x2].forEach(function (x) {
        A.ell(g, x, y, r, r * 1.16, A.lin(g,x,y-r,x,y+r,[color || '#150d2e','#291648','#6b4989']),1.2,'#201131');
        A.ell(g, x - r * 0.28, y - r * 0.4, r * 0.42, r * 0.46, '#fff');
        A.ell(g, x + r * 0.32, y + r * 0.5, r * 0.2, r * 0.2, '#cfe4ff');
      });
    }
    function cheeks(g, x1, x2, y) { A.ell(g, x1, y, 6, 3.6, A.rad(g,x1,y,6,['#ff97a9','rgba(255,105,130,0)'])); A.ell(g, x2, y, 6, 3.6, A.rad(g,x2,y,6,['#ff97a9','rgba(255,105,130,0)'])); }
    function feet(g, x1, x2, c) { A.ell(g, x1, 88, 10, 5.5, c, 3.2); A.ell(g, x2, 88, 10, 5.5, c, 3.2); }
    function tube(g, x, y, rot, len, th, cols, band) {
      g.save(); g.translate(x, y); g.rotate(rot);
      A.box(g, -len * 0.4, -th / 2, len, th, th * 0.35, A.lin(g, 0, -th / 2, 0, th / 2, cols), 3.4);
      if (band) A.box(g, -len * 0.08, -th / 2, len * 0.14, th, 1, band, 2);
      A.box(g, len * 0.5, -th * 0.64, len * 0.2, th * 1.28, 3, A.lin(g, 0, -th / 2, 0, th / 2, [band || cols[0], cols[1]]), 3.4);
      A.ell(g, len * 0.7, 0, th * 0.12, th * 0.4, '#1b1233');
      A.box(g, -len * 0.28, -th * 0.34, len * 0.6, th * 0.16, th * 0.08, 'rgba(255,255,255,.6)');
      g.restore();
    }
    function bolt(g, x, y, s, rot) {
      g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s);
      A.shape(g, 'M2 -12 L-7 2 L-1 2 L-3 12 L7 -3 L1 -3 Z', '#ffe23d', 3 / s);
      g.restore();
    }

    var DRAW = {
      // 눈곰이: 하늘색 목도리와 눈덩이 대포
      bear: function (g, shut) {
        feet(g, 34, 60, '#d5e6f7');
        A.ell(g, 24, 28, 10, 10, '#f4faff', 3.6); A.ell(g, 70, 28, 10, 10, '#f4faff', 3.6);
        A.ell(g, 24, 29, 5, 5, '#9fd4ff'); A.ell(g, 70, 29, 5, 5, '#9fd4ff');
        A.shape(g, 'M47 20 C74 20 84 42 82 64 C81 82 67 89 47 89 C27 89 13 82 12 64 C10 42 20 20 47 20 Z', A.rad(g, 44, 48, 48, ['#ffffff', '#eaf4ff', '#a9c9ec']), 4);
        eyes(g, 33, 58, 44, 5.6, shut); cheeks(g, 24, 68, 54);
        A.ell(g, 46, 54, 11, 8.5, '#ffffff', 2.4); A.shape(g, 'M41 50 L51 50 L46 55 Z', '#34406e', 2);
        A.shape(g, 'M46 55 L46 58 M40 58 Q43 61 46 58 Q49 61 52 58', null, 2.2);
        A.shape(g, 'M15 64 Q47 78 80 63 L80 72 Q47 87 16 73 Z', A.lin(g, 0, 62, 0, 84, ['#6fd0ff', '#2c86e8']), 3.2);
        A.shape(g, 'M24 74 L18 90 L30 90 L34 77 Z', '#4aa8ff', 3);
        A.shape(g, 'M24 82 L26 90', null, 2, '#bfe6ff');
        tube(g, 76, 74, -0.2, 39, 26, ['#f3fbff', '#86b8e8'], '#5fc4ff');
        A.ell(g, 101, 69, 7, 7, '#fff', 2.8); A.ell(g, 99, 67, 2.4, 2.4, '#cfe9ff');
      },
      // 콩다람: 큰 꼬리, 도토리 새총
      squirrel: function (g, shut) {
        A.shape(g, 'M24 86 C-8 84 -10 34 16 22 C36 14 40 36 28 42 C18 48 24 66 34 74 Z', A.rad(g, 10, 46, 40, ['#ffcf8f', '#e98a3c', '#a84c1c']), 4);
        A.shape(g, 'M14 34 C4 48 8 66 18 74', null, 4, '#ffe1b4');
        feet(g, 40, 62, '#b8602a');
        A.shape(g, 'M32 32 L30 8 L46 22 Z', '#e08038', 3.6); A.shape(g, 'M68 32 L72 8 L56 22 Z', '#e08038', 3.6);
        A.shape(g, 'M34 24 L33 14 L41 21 Z M66 24 L69 14 L61 21 Z', '#ffd9c0');
        A.shape(g, 'M51 20 C74 20 82 42 79 64 C78 82 66 89 51 89 C36 89 25 82 24 64 C21 42 29 20 51 20 Z', A.rad(g, 48, 46, 44, ['#ffc684', '#ec9042', '#b85a22']), 4);
        A.ell(g, 52, 74, 16, 13, '#fff0d6'); A.ell(g, 51, 55, 17, 11, '#fff0d6');
        eyes(g, 40, 63, 44, 6.4, shut); cheeks(g, 32, 72, 55);
        A.ell(g, 51.5, 51, 3.4, 2.6, '#4b2430');
        A.box(g, 47, 57, 9, 8, 2, '#fff', 2.2); A.shape(g, 'M51.5 57 L51.5 64', null, 1.6);
        A.shape(g, 'M80 90 L80 68 M80 70 L70 54 M80 70 L92 54', null, 9); A.shape(g, 'M80 90 L80 68 M80 70 L70 54 M80 70 L92 54', null, 4.4, '#9a5a2c');
        A.shape(g, 'M70 54 Q81 62 92 54', null, 2.4, '#ff5b6e');
        A.ell(g, 81, 54, 6, 7, '#c9853f', 2.6); A.shape(g, 'M74 51 Q81 43 88 51 Z', '#6e3d1c', 2.4);
        A.ell(g, 78, 72, 6, 5, '#ec9042', 2.8);
      },
      // 펑펑복어: 가시와 머리 위 심지
      puffer: function (g, shut) {
        A.shape(g, 'M50 14 C50 4 58 6 60 -2', null, 5.4); A.shape(g, 'M50 14 C50 4 58 6 60 -2', null, 2.4, '#d9b98a');
        A.star(g, 61, -4, 9, 0.45, 7); g.fillStyle = '#ffdf4a'; g.fill(); g.lineWidth = 2.4; g.strokeStyle = '#ff6a2b'; g.stroke();
        A.shape(g, 'M14 50 C-6 36 -10 66 4 66 C-2 78 14 78 18 64 Z', '#ff9d3f', 3.6);
        A.star(g, 50, 53, 51, 0.71, 12, 0.1);
        g.fillStyle = '#ff6b25'; g.fill(); g.lineWidth = 3.6; g.strokeStyle = A.INK; g.lineJoin = 'round'; g.stroke();
        A.ell(g, 50, 53, 38, 36, A.rad(g, 48, 48, 42, ['#fff39a', '#ffd52f', '#f0a21d']), 3.6);
        A.shape(g, 'M16 62 Q50 74 84 62 C80 82 66 89 50 89 C34 89 20 82 16 62 Z', '#fffdf0');
        A.ell(g, 26, 36, 4, 3, '#e58f1a'); A.ell(g, 72, 32, 5, 3.4, '#e58f1a'); A.ell(g, 50, 24, 4, 2.6, '#e58f1a');
        if (shut) eyes(g, 34, 66, 48, 9, true);
        else { A.ell(g, 34, 47, 10.5, 11.5, '#fff', 3); A.ell(g, 66, 47, 10.5, 11.5, '#fff', 3); A.ell(g, 37, 48, 6, 7, '#241640'); A.ell(g, 68, 48, 6, 7, '#241640'); A.ell(g, 35, 45, 2.4, 2.8, '#fff'); A.ell(g, 66, 45, 2.4, 2.8, '#fff'); }
        cheeks(g, 24, 76, 60);
        A.ell(g, 51, 66, 8, 6, '#ff8f8f', 3); A.ell(g, 51, 66, 3.6, 2.6, '#7d2440');
        A.shape(g, 'M88 54 C104 44 108 60 98 64 C104 72 94 76 86 66 Z', '#ff9d3f', 3.4);
      },
      // 금고돼지: 등에 동전 구멍, 동전 대포
      pig: function (g, shut) {
        feet(g, 34, 62, '#e06a95');
        A.shape(g, 'M12 58 q-12 -2 -9 -11 q5 -6 8 1 q1 6 -6 4', null, 4.4, A.INK);
        A.shape(g, 'M24 32 L20 12 L42 22 Z', '#ff86b0', 3.6); A.shape(g, 'M72 32 L78 12 L56 22 Z', '#ff86b0', 3.6);
        A.shape(g, 'M48 20 C76 20 86 42 84 62 C83 82 68 89 48 89 C28 89 13 82 12 62 C10 42 20 20 48 20 Z', A.rad(g, 45, 46, 48, ['#ffdbe8', '#ff9fc2', '#e0608f']), 4);
        A.box(g, 35, 24, 27, 6, 3, '#6d2348', 2);
        A.ell(g, 48, 13, 11, 11, '#ffc52e', 3.2); A.ell(g, 48, 13, 6.8, 6.8, '#ffe27a', 1.6, '#d98a14');
        A.shape(g, 'M34 25 L63 25', null, 3);
        eyes(g, 33, 63, 47, 5.6, shut); cheeks(g, 23, 74, 57);
        A.ell(g, 48, 58, 13, 9.5, '#ffbcd4', 3.2); A.ell(g, 43.500, 58, 2.6, 3.8, '#8e2f5c'); A.ell(g, 52.5, 58, 2.6, 3.8, '#8e2f5c');
        A.shape(g, 'M41 72 Q48 77 55 72', null, 2.8);
        tube(g, 78, 76, -0.2, 34, 23, ['#ffe48a', '#d9901c'], '#fff2b8');
        A.ell(g, 99, 71, 6.4, 7, '#ffd23e', 2.6);
      },
      // 응원토끼: 긴 귀, 확성기, 머리띠
      rabbit: function (g, shut) {
        feet(g, 36, 60, '#ffe3ef');
        A.shape(g, 'M36 32 C20 -2 26 -14 34 -13 C44 -12 46 12 45 30 Z', A.lin(g, 24, 0, 46, 0, ['#ffffff', '#ffd6e6']), 3.8);
        A.shape(g, 'M54 30 C54 6 62 -14 72 -10 C80 -6 72 16 62 34 Z', A.lin(g, 54, 0, 76, 0, ['#ffffff', '#ffd6e6']), 3.8);
        A.shape(g, 'M37 24 C30 6 31 -5 35 -5 C40 -4 41 12 41 24 Z M59 24 C60 8 66 -4 70 -2 C73 1 68 14 62 26 Z', '#ff9dc0');
        A.shape(g, 'M48 24 C74 24 83 44 81 65 C80 82 67 89 48 89 C29 89 16 82 15 65 C13 44 22 24 48 24 Z', A.rad(g, 45, 48, 46, ['#ffffff', '#fff0f6', '#f0b4cf']), 4);
        A.shape(g, 'M18 40 Q48 27 79 40 L80 48 Q48 35 17 48 Z', '#ff5c8a', 3); A.star(g, 48, 37, 7, 0.5, 5); g.fillStyle = '#ffe14d'; g.fill(); g.lineWidth = 2; g.strokeStyle = A.INK; g.stroke();
        eyes(g, 35, 60, 56, 6.2, shut, '#5a1f4d'); cheeks(g, 25, 70, 65);
        A.shape(g, 'M44 63 L52 63 L48 67 Z', '#ff6f9c', 2); A.shape(g, 'M42 70 Q48 78 54 70 Q48 74 42 70 Z', '#8e2347', 2.4);
        A.ell(g, 14, 72, 9, 9, '#ffe14d', 3); A.shape(g, 'M8 68 L20 76 M20 67 L8 77 M14 63 L14 81', null, 2, '#fff');
        g.save(); g.translate(78, 72); g.rotate(-0.25);
        A.shape(g, 'M-6 -6 L8 -8 L28 -17 L28 17 L8 8 L-6 6 Z', A.lin(g, 0, -14, 0, 14, ['#fff0a0', '#ffb52e']), 3.4); A.ell(g, 28, 0, 5, 17, '#ff7a4d', 3.2);
        g.restore();
      },
      // 저격부엉: 큰 고글 눈, 긴 총열
      owl: function (g, shut) {
        A.shape(g, 'M34 90 l-5 4 M34 90 l1 5 M34 90 l6 4 M58 90 l-5 4 M58 90 l1 5 M58 90 l6 4', null, 4, '#e08a1c');
        A.shape(g, 'M18 30 L12 4 L36 18 Z M76 30 L82 4 L58 18 Z', '#1f8f86', 3.6);
        A.shape(g, 'M47 14 C76 14 86 40 84 62 C83 82 67 90 47 90 C27 90 11 82 10 62 C8 40 18 14 47 14 Z', A.rad(g, 44, 42, 50, ['#8cf0dc', '#35b8a6', '#136a72']), 4);
        A.shape(g, 'M12 50 C2 62 4 82 18 84 C24 74 24 60 20 50 Z', '#1f8f86', 3.4);
        A.shape(g, 'M26 62 C34 56 60 56 68 62 C72 80 60 88 47 88 C34 88 22 80 26 62 Z', '#fff3d2');
        A.shape(g, 'M34 68 q4 5 8 0 q4 5 8 0 q4 5 8 0 M38 77 q4 5 8 0 q4 5 8 0', null, 2.2, '#d9a865');
        A.shape(g, 'M8 36 L86 36', null, 6, '#6a3f2a');
        [30, 63].forEach(function (x) {
          A.ell(g, x, 38, 16.5, 16.5, '#ffb52e', 3.6); A.ell(g, x, 38, 12, 12, '#fffbe8', 2.4);
        });
        if (shut) A.shape(g, 'M21 38 q9 8 18 0 M54 38 q9 8 18 0', null, 3.4);
        else { A.ell(g, 32, 38, 7, 8, '#241640'); A.ell(g, 65, 38, 7, 8, '#241640'); A.ell(g, 29.500, 35, 2.8, 3, '#fff'); A.ell(g, 62.5, 35, 2.8, 3, '#fff'); }
        A.shape(g, 'M42 46 L52 46 L47 58 Z', '#ff9d2e', 2.8);
        g.save(); g.translate(65, 74); g.rotate(-0.14);
        A.box(g, -16, -5, 26, 12, 4, '#8a5230', 3.2); A.box(g, 6, -4, 44, 7, 3, A.lin(g, 0, -4, 0, 4, ['#e8f4ff', '#6a7fa8']), 3); A.box(g, 45, -6, 7, 11, 2, '#ff5c7c', 2.6);
        A.box(g, 6, -14, 18, 7, 3.5, '#3b4a78', 2.8); A.ell(g, 24, -10.5, 2.6, 3.8, '#7fe6ff', 1.6);
        g.restore();
      },
      // 번개냥: 번개 꼬리, 줄무늬
      cat: function (g, shut) {
        A.shape(g, 'M18 80 L-6 66 L6 58 L-10 36 L22 54 L10 60 L30 72 Z', '#ffe23d', 3.8);
        feet(g, 34, 62, '#5b3fae');
        A.shape(g, 'M18 40 L14 6 L42 22 Z M78 40 L82 6 L54 22 Z', '#7a57d6', 3.8); A.shape(g, 'M22 28 L20 15 L33 23 Z M74 28 L76 15 L63 23 Z', '#ffb7dc');
        A.shape(g, 'M48 20 C76 20 86 40 83 62 C82 82 67 89 48 89 C29 89 14 82 13 62 C10 40 20 20 48 20 Z', A.rad(g, 45, 44, 48, ['#c5a8ff', '#8b66ea', '#4d31a8']), 4);
        A.shape(g, 'M40 22 L44 34 L48 23 L52 34 L56 22', null, 4, '#4d31a8');
        A.ell(g, 48, 76, 16, 11, '#efe4ff');
        eyes(g, 32, 64, 48, 8, shut, '#241640');
        if (!shut) { A.ell(g, 32, 49, 2.4, 6.4, '#ffe23d'); A.ell(g, 64, 49, 2.4, 6.4, '#ffe23d'); A.ell(g, 29.5, 45, 2.4, 2.6, '#fff'); A.ell(g, 61.5, 45, 2.4, 2.6, '#fff'); }
        bolt(g, 21, 62, 0.55, 0.3); bolt(g, 76, 62, 0.55, -0.3);
        A.shape(g, 'M44 57 L52 57 L48 61 Z', '#ff8fc0', 2); A.shape(g, 'M41 63 Q45 67 48 62 Q51 67 55 63', null, 2.6); A.shape(g, 'M51 65 L53 70 L55 64 Z', '#fff', 1.4);
        A.shape(g, 'M8 52 L20 55 M8 60 L19 60 M88 52 L77 55 M88 60 L78 60', null, 2.2, '#efe4ff');
        A.shape(g, 'M80 90 L88 52', null, 8); A.shape(g, 'M80 90 L88 52', null, 4, '#d8e2ff');
        A.ell(g, 89, 46, 10, 10, A.rad(g, 89, 46, 10, ['#ffffff', '#fff27a', '#ffb52e']), 3.2); bolt(g, 89, 46, 0.6);
        A.ell(g, 82, 78, 6, 5, '#8b66ea', 2.8);
      },
      // 혜성고래: 별 분수, 우주 대포
      whale: function (g, shut) {
        A.shape(g, 'M44 12 C40 -4 26 -6 22 2 M48 12 C50 -8 66 -8 70 0', null, 6.4); A.shape(g, 'M44 12 C40 -4 26 -6 22 2 M48 12 C50 -8 66 -8 70 0', null, 3.2, '#9fe8ff');
        [[20, 9, 7], [71, 8, 7], [46, 2, 8]].forEach(function (s) { A.star(g, s[0], s[1], s[2], 0.5, 5); g.fillStyle = '#ffe14d'; g.fill(); g.lineWidth = 2.6; g.strokeStyle = A.INK; g.stroke(); });
        A.shape(g, 'M14 66 C-4 60 -12 44 -8 34 C0 38 4 42 8 44 C6 36 8 30 14 28 C20 40 22 54 24 64 Z', '#2c6fe0', 3.8);
        feet(g, 34, 60, '#2459bd');
        A.shape(g, 'M48 12 C80 12 90 38 87 60 C85 82 68 90 48 90 C28 90 10 82 9 60 C7 38 17 12 48 12 Z', A.rad(g, 44, 40, 52, ['#a5e4ff', '#4596f5', '#1f45a8']), 4);
        A.shape(g, 'M12 62 Q48 78 85 60 C82 82 67 88 48 88 C29 88 14 82 12 62 Z', '#e9f7ff');
        A.shape(g, 'M24 74 L30 86 M36 76 L39 88 M48 77 L48 88 M60 76 L57 88 M72 73 L66 86', null, 2.2, '#9cc4ec');
        A.ell(g, 30, 26, 3, 3, '#fff'); A.ell(g, 66, 22, 2.2, 2.2, '#fff'); A.ell(g, 20, 40, 2, 2, '#fff');
        eyes(g, 31, 66, 46, 7, shut); cheeks(g, 20, 78, 57);
        A.shape(g, 'M38 56 Q48 65 59 56 Q56 67 48 67 Q41 67 38 56 Z', '#7d2450', 2.8);
        tube(g, 82, 76, -0.24, 44, 28, ['#8f7bff', '#3a2596'], '#ffd23e'); A.star(g, 78, 77, 7, 0.5, 5); g.fillStyle = '#ffe14d'; g.fill();
      },
      // 불꽃용: 뿔·날개·입에서 불
      dragon: function (g, shut) {
        A.shape(g, 'M22 50 C-4 40 -10 18 -6 6 C6 10 12 14 16 20 C18 14 22 12 26 12 C32 24 32 40 30 52 Z', A.lin(g, -6, 6, 26, 52, ['#ffd45c', '#ff7a2e']), 3.8);
        A.shape(g, 'M-4 10 L20 42 M16 22 L24 44', null, 2.6, '#c2410f');
        A.shape(g, 'M22 82 C4 92 -8 82 -10 70 L-2 72 C0 78 10 76 20 68 Z', '#e0382e', 3.6);
        feet(g, 36, 62, '#c22a2a');
        A.shape(g, 'M32 24 C24 14 24 4 30 -4 C34 6 40 12 44 18 Z M66 24 C74 14 74 4 68 -4 C64 6 58 12 54 18 Z', '#fff1c4', 3.4);
        A.shape(g, 'M49 16 C76 16 86 38 83 62 C82 82 68 90 49 90 C30 90 16 82 15 62 C12 38 22 16 49 16 Z', A.rad(g, 46, 42, 50, ['#ff9d7a', '#f0483a', '#a01830']), 4);
        A.shape(g, 'M43 18 L49 6 L55 18 Z', '#ffc23d', 3);
        A.shape(g, 'M49 62 C64 62 70 70 68 80 C64 88 34 88 30 80 C28 70 34 62 49 62 Z', '#ffe7a8'); A.shape(g, 'M34 71 L64 71 M33 79 L65 79', null, 2.2, '#e0a44a');
        eyes(g, 35, 63, 42, 7, shut); A.shape(g, 'M25 32 L42 37 M73 32 L56 37', null, 4.2);
        A.ell(g, 45, 52, 1.6, 1.8, '#6d1020'); A.ell(g, 53, 52, 1.6, 1.8, '#6d1020');
        A.shape(g, 'M36 56 Q49 68 64 55 Q60 70 49 70 Q40 69 36 56 Z', '#6d1020', 2.8); A.shape(g, 'M40 59 L43 64 L46 61 Z M58 59 L55 64 L52 61 Z', '#fff');
        A.shape(g, 'M70 62 C84 52 88 60 104 48 C100 58 108 60 112 58 C106 72 96 80 84 78 C76 78 70 72 70 62 Z', A.lin(g, 70, 0, 110, 0, ['#fff6a0', '#ffb52e', '#ff5a1f']), 3.2);
        A.shape(g, 'M76 65 C84 60 90 64 98 60 C94 70 84 73 78 71 Z', '#fffbe0');
      },
      // 시간거북: 시계 등딱지, 모래시계 지팡이
      turtle: function (g, shut) {
        A.ell(g, 24, 88, 10, 5.5, '#3f9e55', 3.2); A.ell(g, 60, 88, 10, 5.5, '#3f9e55', 3.2);
        A.ell(g, 34, 56, 38, 34, A.rad(g, 32, 50, 40, ['#ffe58a', '#f0a52a', '#a85c12']), 4);
        A.ell(g, 34, 56, 27, 24, '#fffaf0', 3);
        for (var i = 0; i < 12; i++) { var a = i * A.TAU / 12; A.ell(g, 34 + Math.cos(a) * 21.500, 56 + Math.sin(a) * 18.5, i % 3 ? 1.4 : 2.4, i % 3 ? 1.4 : 2.4, '#4b3b78'); }
        A.shape(g, 'M34 56 L34 42 M34 56 L46 61', null, 4, '#e0382e'); A.ell(g, 34, 56, 3.4, 3.4, '#ffd23e', 2);
        A.shape(g, 'M66 26 C86 26 94 42 91 56 C89 70 78 76 66 76 C54 76 44 70 43 56 C41 42 48 26 66 26 Z', A.rad(g, 63, 44, 32, ['#d6ff9e', '#6fd86a', '#2a9152']), 3.8);
        A.shape(g, 'M42 32 L88 32 L76 -8 Q66 -14 58 -4 Z', A.lin(g, 44, 0, 88, 0, ['#8f7bff', '#4b2fb8']), 3.6); A.shape(g, 'M38 35 Q66 22 94 35 Q92 41 88 40 Q66 30 44 40 Q39 41 38 35 Z', '#ffd23e', 3);
        A.star(g, 67, 14, 7, 0.5, 5); g.fillStyle = '#ffe14d'; g.fill();
        eyes(g, 57, 78, 50, 5.6, shut); cheeks(g, 50, 85, 59);
        A.shape(g, 'M61 62 Q67 68 74 62', null, 2.8); A.shape(g, 'M56 68 Q66 84 78 68 Q72 90 66 88 Q60 86 56 68 Z', '#fff', 2.6);
        A.shape(g, 'M95 92 L99 50', null, 7); A.shape(g, 'M95 92 L99 50', null, 3.4, '#9a5a2c');
        A.shape(g, 'M91 26 L109 26 L102 38 L109 50 L91 50 L98 38 Z', '#dff6ff', 3); A.shape(g, 'M95 48 L105 48 L100 42 Z M96 29 L104 29 L100 35 Z', '#ffb52e');
        A.ell(g, 95, 74, 5.5, 5, '#6fd86a', 2.6);
      }
    };

    A.hasHero = function (id) { return Boolean(DRAW[id]); };
    // 장비는 눈을 뜬 그림과 감은 그림에 함께 구워 둔다.
    function regalia(g, id) {
      var gold = A.lin(g,0,0,0,34,['#fffed5','#ffdf35','#e87a11']);
      if (id === 'bear') {
        A.shape(g,'M15 28 Q45 6 78 28 L73 36 Q46 27 20 36Z','#1461cb',3);
        A.shape(g,'M32 23 L46 5 L60 23 L46 37Z','#77faff',3);
        A.shape(g,'M46 11 V31 M37 21 H55',null,4,'#fff');
        A.shape(g,'M17 65 L-2 56 L4 68 L-3 74 L20 78Z','#168df8',3);
      } else if (id === 'squirrel') {
        A.shape(g,'M24 33 Q43 3 78 26 L91 35 Q54 29 24 37Z','#148957',3);
        A.shape(g,'M30 28 Q17 9 38 1 Q40 13 30 28Z','#95ed39',3);
        A.shape(g,'M23 60 L60 70 L35 83Z','#eb3541',3);
        A.ell(g,81,52,9,9,gold,3);
        A.shape(g,'M71 50 Q80 36 91 50Z','#87412a',3);
      } else if (id === 'puffer') {
        A.shape(g,'M23 28 L39 34 M76 25 L62 30',null,5);
        A.shape(g,'M38 18 L40 9 H60 L62 18Z','#344062',3);
        A.shape(g,'M19 60 L27 64 M75 63 L82 58',null,4,'#ff6041');
      } else if (id === 'pig') {
        A.ell(g,63,47,13,13,'rgba(255,250,170,.22)',6);
        A.ell(g,63,47,13,13,null,3.5,'#ffec58');
        A.shape(g,'M14 35 L11 10 L30 23 M72 22 L88 9 L84 36','#ff87b4',3);
        A.shape(g,'M25 70 L44 80 L58 72 L58 90 L44 84 L26 91Z','#ac174d',3);
        A.ell(g,44,81,5,5,'#ffde45',2);
      } else if (id === 'rabbit') {
        A.shape(g,'M21 40 Q0 36 8 17 Q21 18 24 30 Q31 13 43 21 Q43 36 21 40Z','#ff307b',3);
        A.ell(g,23,34,7,7,gold,3);
        A.shape(g,'M39 69 Q49 73 58 68 Q49 90 39 69Z','#df2667',2.5);
        A.shape(g,'M88 61 L96 76',null,4,'#fff');
      } else if (id === 'owl') {
        A.shape(g,'M11 10 L46 20 L84 8 L72 21 L47 29 L21 22Z',gold,3);
        A.ell(g,63,38,14,14,'rgba(0,220,255,.28)',3,'#69ffff');
        A.shape(g,'M63 24 V32 M63 44 V52 M49 38 H57 M69 38 H77',null,3);
        A.shape(g,'M36 70 L47 80 L58 70 L47 88Z','#087174',2);
      } else if (id === 'cat') {
        A.shape(g,'M52 3 L30 28 H45 L39 43 L67 17 H52Z','#ffed32',3);
        A.shape(g,'M76 39 L86 21 L85 34 L102 26 L94 43Z','#fff958',3);
        A.shape(g,'M19 37 L35 41 M75 35 L62 40',null,4);
      } else if (id === 'whale') {
        A.shape(g,'M17 18 L34 22 L47 8 L61 22 L79 16 L73 32 Q48 25 23 33Z',gold,3);
        A.shape(g,'M47 13 L55 23 L47 32 L39 23Z','#fb478f',2);
        A.shape(g,'M9 60 Q-4 80 40 71 Q85 63 95 38 Q102 57 49 76 Q-7 89 9 60Z','#afffff',2);
      } else if (id === 'dragon') {
        A.shape(g,'M31 25 L23 0 L40 12 L49 -4 L59 12 L76 0 L67 26 L49 19Z',gold,3.5);
        A.shape(g,'M49 1 L57 15 L49 26 L41 15Z','#e22238',3);
        A.shape(g,'M15 59 L38 77 L49 72 L60 77 L76 65 L66 88 H32Z','#552468',3);
        A.shape(g,'M27 72 L49 86 L66 75',null,4,'#ffcd40');
      } else if (id === 'turtle') {
        A.shape(g,'M39 30 Q52 0 87 -7 L77 5 L86 29 Q64 21 39 30Z','#572aca',3);
        A.shape(g,'M67 0 L71 11 L82 15 L71 18 L66 28 L62 18 L52 15 L62 11Z',gold,2);
        A.shape(g,'M92 25 H108 M92 51 H108',null,6,'#ffc629');
        A.shape(g,'M54 67 L66 75 L80 66 L69 92 L63 82 L58 85Z','#f2ffff',2.5);
      }
    }

    A.drawHero = function (g, id, shut) {
      (DRAW[id] || DRAW.bear)(g, shut);
      regalia(g,id);
    };
    return {};
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
