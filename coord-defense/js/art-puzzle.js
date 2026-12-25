/*
 * [그림 조각 G] js/art-puzzle.js — 퍼즐 보석·이어지는 빛줄·떨어짐·터짐 효과
 * 입력: puzzle.setPainter가 넘기는 view(grid·chain·enabled·boardEl·gridEl·svgEl 읽기만), puzzle:cleared 이벤트
 * 출력: 퍼즐판 위에 겹친 캔버스(터치를 막지 않음). 기본 칸은 숨기기만 하고 지우지 않는다
 * 켜고 끄기: index.html에서 이 줄을 지우면 기본 도형 칸으로 돌아간다. 움직임이 없으면 그리기를 쉰다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('puzzle', function (A) {
    var PAD = 14, BOARD = 204, FULL = BOARD + PAD * 2;
    var GEM = [
      { c: ['#d6fbff', '#45b8ff', '#1553c9'], glow: '#7fe0ff' },
      { c: ['#fff0b0', '#ffa030', '#d6480f'], glow: '#ffd36b' },
      { c: ['#dcffb0', '#45d96a', '#0b8a56'], glow: '#a6ff9a' },
      { c: ['#ffd9ff', '#c169ff', '#6a24c4'], glow: '#eab0ff' },
      { c: ['#ffe4ec', '#ff476e', '#9f1239'], glow: '#ff6b8b' }
    ];
    var cv = null, g = null, els = null, view = null, raf = 0, sig = '', on = false;
    var cellPx = BOARD / 5;
    var lastChain = [], chainType = 0;
    var fall = null;   // { t, from:[[이전 줄]] }
    var bits = [], pops = [], glint = null, glintTimer = 0, lastT = 0;

    // ---------- 보석 4종 + 칼 보석 1종 (색 + 모양이 모두 다름) ----------
    function gemPath(type) {
      if (type === 0) return 'M50 8 C74 8 92 26 92 50 C92 74 74 92 50 92 C26 92 8 74 8 50 C8 26 26 8 50 8 Z';
      if (type === 1) return 'M28 10 L72 10 L90 28 L90 72 L72 90 L28 90 L10 72 L10 28 Z';
      if (type === 2) return 'M50 6 Q56 6 60 13 L93 76 Q97 88 84 90 L16 90 Q3 88 7 76 L40 13 Q44 6 50 6 Z';
      if (type === 4) return 'M88 12 L68 15 L36 47 L26 37 L19 44 L29 54 L13 70 L10 82 L18 90 L30 87 L46 71 L56 81 L63 74 L53 64 L85 32 Z';
      return 'M50 3 L88 38 L50 97 L12 38 Z';
    }
    function drawGem(c, type) {
      var G = GEM[type] || GEM[0];
      A.shape(c, gemPath(type), A.lin(c, 20, 5, 75, 95, G.c), 7, '#2a1a45');
      c.save();
      c.clip(new Path2D(gemPath(type)));
      if (type === 0) {
        A.shape(c, 'M50 8 L72 32 L92 50 L70 68 L50 92 L30 68 L8 50 L30 32 Z', 'rgba(255,255,255,.16)');
        A.ell(c, 50, 50, 23, 23, A.lin(c, 30, 28, 70, 74, ['rgba(255,255,255,.75)', 'rgba(255,255,255,.05)']));
        A.shape(c, 'M8 50 L30 68 L50 92 L92 92 L92 50 L70 68 Z', 'rgba(10,20,110,.2)');
      } else if (type === 1) {
        A.shape(c, 'M10 28 L28 10 L72 10 L90 28 L70 32 L30 32 Z', 'rgba(255,255,255,.5)');
        A.shape(c, 'M90 28 L90 72 L72 90 L68 68 L70 32 Z', 'rgba(130,30,0,.2)');
        A.shape(c, 'M72 90 L28 90 L10 72 L31 68 L68 68 Z', 'rgba(130,30,0,.32)');
        A.box(c, 30, 32, 40, 36, 5, A.lin(c, 30, 30, 70, 70, ['rgba(255,255,255,.6)', 'rgba(255,255,255,.05)']));
      } else if (type === 2) {
        A.shape(c, 'M50 6 L50 40 L26 74 L4 90 Z', 'rgba(255,255,255,.4)');
        A.shape(c, 'M50 6 L50 40 L74 74 L96 90 Z', 'rgba(0,70,50,.16)');
        A.shape(c, 'M4 92 L26 74 L74 74 L96 92 Z', 'rgba(0,70,50,.34)');
        A.shape(c, 'M50 40 L26 74 L74 74 Z', A.lin(c, 36, 40, 64, 76, ['rgba(255,255,255,.62)', 'rgba(255,255,255,.05)']));
      } else if (type === 4) {
        A.shape(c, 'M88 12 L68 15 L36 47 L44 56 Z', 'rgba(255,255,255,.58)');
        A.shape(c, 'M88 12 L85 32 L53 64 L44 56 Z', 'rgba(110,0,35,.32)');
        A.shape(c, 'M26 37 L19 44 L56 81 L63 74 Z', A.lin(c, 22, 40, 60, 78, ['#fff0a0', '#ffd23e', '#d97706']));
        A.ell(c, 18, 82, 9, 9, '#be123c');
      } else {
        A.shape(c, 'M50 3 L88 38 L68 38 L50 22 L32 38 L12 38 Z', 'rgba(255,255,255,.5)');
        A.shape(c, 'M12 38 L32 38 L50 97 Z', 'rgba(255,255,255,.18)');
        A.shape(c, 'M88 38 L68 38 L50 97 Z', 'rgba(50,0,110,.34)');
        A.shape(c, 'M50 22 L68 38 L50 97 L32 38 Z', A.lin(c, 36, 24, 62, 84, ['rgba(255,255,255,.62)', 'rgba(255,255,255,0)']));
      }
      // 유리 표면의 반사 띠와 컷마다 다른 굴절면
      if (type === 0) {
        A.ell(c,50,50,39,39,A.rad(c,54,55,44,['#78ecff','#249eff','#1739ae']));
        A.shape(c,'M16 58 Q44 93 84 59 Q68 92 40 84 Q20 80 16 58Z','#45eaff');
        A.ell(c,43,34,26,16,A.lin(c,43,17,43,50,['#f3ffff','rgba(190,247,255,.16)']));
        A.ell(c,72,69,5,3,'#fff');
      } else if (type === 1) {
        A.shape(c,'M10 28 L30 32 L31 68 L10 72Z M68 68 L90 72 L72 90Z','#ffcc44');
        A.shape(c,'M28 10 L30 32 L10 28Z M72 10 L90 28 L70 32Z','#fff1a1');
        A.shape(c,'M30 32 H70 L68 68 H31Z',A.lin(c,40,32,52,68,['#ffdd51','#ff880b']),2,'#ffed8f');
      } else if (type === 2) {
        A.shape(c,'M13 80 L49 12 L50 38 L26 74Z M50 38 L74 74 L50 61Z','#a4ff8c');
        A.shape(c,'M50 38 L87 80 L74 74Z M25 75 L50 61 L74 75Z','#00b567');
        A.shape(c,'M25 75 H74 L50 84Z','#7affa8');
      } else if (type === 3) {
        A.shape(c,'M50 4 L50 23 L32 38 L12 38Z M50 23 V94 L68 38Z','#d483ff');
        A.shape(c,'M50 23 L32 38 L50 94Z','#efc3ff');
        A.shape(c,'M12 38 H88 M50 4 L32 38 L50 94 L68 38Z',null,2,'#fff2fd');
      } else {
        A.shape(c,'M39 49 L68 17 L85 14 L46 56Z','#ffbec6');
        A.shape(c,'M45 56 L85 15 L81 31 L53 61Z','#ff244b');
        A.shape(c,'M20 44 L26 37 L63 74 L56 81Z','#ffcb30',3,'#80234c');
        A.ell(c,41,59,7,7,'#ff1839',3,'#fff492');
        A.ell(c,18,82,6,6,'#ffcc39');
      }
      if (type !== 4) {
        A.shape(c,'M0 0 H100 V25 Q54 24 0 63Z',A.lin(c,30,8,48,52,['rgba(255,255,255,.52)','rgba(255,255,255,.04)']));
        A.shape(c,gemPath(type),null,5,'rgba(255,255,245,.55)');
      }
      c.restore();
      if (type === 3) A.ell(c, 36, 30, 6, 3.6, '#fff');
      else if (type === 2) A.ell(c, 42, 27, 4, 7, '#fff');
      else if (type === 4) A.ell(c, 68, 25, 6, 3.5, '#fff');
      else A.ell(c, 31, 26, 9, 5.5, 'rgba(255,255,255,.95)');
    }
    A.drawGem = drawGem; // 캐릭터 색 표시·도감이 같은 보석 그림을 쓴다
    function gem(type) {
      return A.sprite('gem' + type, 62, 66, function (c) {
        c.scale(0.62, 0.62);
        A.ell(c, 50, 95, 34, 8, 'rgba(5,0,30,.45)');
        drawGem(c, type);
        // 안쪽 아래에서 올라오는 빛 + 또렷한 반짝점
        c.save();
        c.clip(new Path2D(gemPath(type)));
        var gr = c.createRadialGradient(50, 88, 2, 50, 84, 42);
        gr.addColorStop(0, GEM[type].glow); gr.addColorStop(1, GEM[type].glow + '00');
        c.globalAlpha = 0.62; c.fillStyle = gr; c.fillRect(0, 0, 100, 100);
        c.restore();
        A.star(c, type === 4 ? 72 : type === 3 ? 38 : 32, type === 2 ? 34 : 28, 11, 0.22, 4); c.fillStyle = '#fff'; c.fill();
      });
    }
    function isMobCell(v) {
      return Boolean(v && typeof v === 'object' && v.kind === 'mob');
    }
    function cellSig(v) {
      return isMobCell(v) ? ('m' + v.hp + ':' + v.turns) : String(v);
    }
    function mobSprite(maxHp) {
      var key = 'boardMob' + (maxHp || 2);
      return A.sprite(key, 62, 66, function (c) {
        c.scale(0.62, 0.62);
        A.ell(c, 50, 94, 32, 8, 'rgba(5,0,30,.45)');
        // 뿔
        var horn = maxHp >= 4 ? '#facc15' : maxHp >= 3 ? '#fb7185' : '#e2e8f0';
        A.shape(c, 'M24 30 L12 10 L35 22 Z', horn, 5, '#2a1a45');
        A.shape(c, 'M76 30 L88 10 L65 22 Z', horn, 5, '#2a1a45');
        // 몸통 (웨이브별 체력에 따라 색감 변화)
        var bodyGrad = maxHp >= 4 ? ['#fda4af', '#e11d48', '#881337'] : maxHp >= 3 ? ['#f0abfc', '#a855f7', '#581c87'] : ['#c4b5fd', '#7c3aed', '#3b0764'];
        A.shape(c, 'M50 16 C75 16 90 36 88 64 C86 84 70 90 50 90 C30 90 14 84 12 64 C10 36 25 16 50 16 Z', A.lin(c, 22, 16, 78, 90, bodyGrad), 6, '#2a1a45');
        A.ell(c, 36, 30, 10, 5.5, 'rgba(255,255,255,.42)');
        // 눈 + 송곳니
        A.ell(c, 35, 45, 7.5, 8.5, '#fff', 2.5, '#2a1a45');
        A.ell(c, 65, 45, 7.5, 8.5, '#fff', 2.5, '#2a1a45');
        A.ell(c, 36, 46, 3.6, 4.4, '#1e1b4b');
        A.ell(c, 64, 46, 3.6, 4.4, '#1e1b4b');
        A.ell(c, 34, 43.5, 1.5, 1.5, '#fff');
        A.ell(c, 62, 43.5, 1.5, 1.5, '#fff');
        A.shape(c, 'M36 60 Q50 68 64 60', 'none', 3.5, '#2a1a45');
        A.shape(c, 'M40 61 L43 69 L46 62 Z', '#fff');
        A.shape(c, 'M54 62 L57 69 L60 61 Z', '#fff');
      });
    }
    function drawBoard(c, size) {
      A.box(c, PAD - 6, PAD - 4, BOARD + 12, BOARD + 12, 15, '#140c33');
      A.box(c, PAD - 6, PAD - 6, BOARD + 12, BOARD + 12, 15, A.lin(c, 0, 0, FULL * 0.5, FULL, ['#fff3bf', '#ffcf5c', '#e0912c', '#a4551a']), 2.4);
      A.box(c, PAD + 6, PAD - 5, BOARD - 12, 1.6, 0.8, 'rgba(255,255,255,.75)');
      A.box(c, PAD - 2.5, PAD - 2.5, BOARD + 5, BOARD + 5, 11, '#241a57', 2, '#7c4218');
      var p = BOARD / size;
      for (var r = 0; r < size; r++) {
        for (var q = 0; q < size; q++) {
          A.box(c, PAD + q * p + 1.5, PAD + r * p + 1.5, p - 3, p - 3, 8, A.lin(c, 0, PAD + r * p, 0, PAD + r * p + p, (r + q) % 2 ? ['#15103d','#282166','#5147a2'] : ['#1b1549','#322875','#6356b9']));
          A.box(c, PAD + q * p + 1.5, PAD + r * p + 1.5, p - 3, p - 3, 8, null, 1.1, 'rgba(176,161,255,.24)');
        }
      }
    }

    function mid(i) { return PAD + (i + 0.5) * cellPx; }

    function ensure(v) {
      if (cv && cv.parentNode === v.boardEl) return;
      cv = document.createElement('canvas');
      cv.className = 'art-gems';
      cv.style.cssText = 'position:absolute;left:' + pct(-PAD) + ';top:' + pct(-PAD) + ';width:' + pct(FULL) + ';height:' + pct(FULL) + ';pointer-events:none;z-index:2;';
      g = cv.getContext('2d');
      v.boardEl.appendChild(cv);
      resize();
      if (root.ResizeObserver) new root.ResizeObserver(resize).observe(v.boardEl);
      root.addEventListener('resize', resize);
    }
    function pct(n) { return (n / BOARD) * 100 + '%'; }
    // 안쪽 좌표는 늘 204칸 그대로, 실제 해상도만 보이는 크기에 맞춘다
    function resize() {
      if (!cv) return;
      var shown = cv.getBoundingClientRect().width || FULL;
      var d = A.clamp(shown * (root.devicePixelRatio || 1) / FULL, 1, 3), px = Math.round(FULL * d);
      if (cv.width === px) return;
      cv.width = cv.height = px;
      g.setTransform(px / FULL, 0, 0, px / FULL, 0, 0);
      wake();
    }

    function paint(v) {
      view = v;
      els = v;
      if (!v.boardEl) return;
      on = true;
      ensure(v);
      cv.style.display = '';
      v.gridEl.style.visibility = 'hidden';
      v.svgEl.style.visibility = 'hidden';
      cellPx = BOARD / v.size;
      if (v.chain.length) {
        lastChain = v.chain.map(function (c) { return { r: c.r, c: c.c }; });
        var hasBattle = false;
        for (var ci = 0; ci < lastChain.length; ci++) {
          var cellV = v.grid[lastChain[ci].r][lastChain[ci].c];
          if (cellV === 4 || isMobCell(cellV)) { hasBattle = true; break; }
        }
        chainType = hasBattle ? 4 : v.grid[lastChain[0].r][lastChain[0].c];
      }
      // 핵 경보 동안 매 순간 불리므로, 달라진 게 있을 때만 다시 그린다
      var gridSig = v.grid.map(function (row) { return row.map(cellSig).join(','); }).join(';');
      var next = v.enabled + '|' + gridSig + '|' + v.chain.map(function (c) { return c.r + '' + c.c; }).join();
      if (next === sig) return;
      sig = next;
      wake();
    }

    function wake() { if (on && !raf) { lastT = performance.now(); raf = root.requestAnimationFrame(frame); } }

    function frame(ts) {
      raf = 0;
      if (!on || !view) return;
      var now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000), busy = false, i, r, c;
      lastT = now;
      var size = view.size, chain = view.chain, G = GEM[chainType];
      g.clearRect(0, 0, FULL, FULL);
      g.drawImage(A.sprite('board' + size, FULL * 1.5, FULL * 1.5, function (x) { x.scale(1.5, 1.5); drawBoard(x, size); }), 0, 0, FULL, FULL);
      var pos = {};
      for (i = 0; i < chain.length; i++) pos[chain[i].r * size + chain[i].c] = i + 1;
      var gs = cellPx * 0.84;

      // 고른 칸 바탕 빛
      if (chain.length) {
        busy = true;
        g.fillStyle = G.glow;
        for (i = 0; i < chain.length; i++) {
          g.globalAlpha = 0.5 + 0.2 * Math.sin(now / 130 - i);
          g.beginPath();
          g.roundRect(PAD + chain[i].c * cellPx + 1, PAD + chain[i].r * cellPx + 1, cellPx - 2, cellPx - 2, 9);
          g.fill();
        }
        g.globalAlpha = 1;
        if (chain.length > 1) {
          g.lineCap = 'round'; g.lineJoin = 'round';
          [[15, A.INK], [12, G.c[2]], [9, G.glow], [4, '#fff']].forEach(function (l) {
            g.beginPath();
            for (var k = 0; k < chain.length; k++) g.lineTo(mid(chain[k].c), mid(chain[k].r));
            g.lineWidth = l[0]; g.strokeStyle = l[1]; g.stroke();
          });
        }
      }

      var swordInChain = 0;
      for (i = 0; i < chain.length; i++) {
        if (view.grid[chain[i].r][chain[i].c] === 4) swordInChain++;
      }

      // 보석 + 판 몹
      var ft = fall ? (now - fall.t) : 1e9;
      g.save();
      if (fall) { g.beginPath(); g.rect(PAD - 2, PAD - 2, BOARD + 4, BOARD + 4); g.clip(); }
      var moving = false;
      for (r = 0; r < size; r++) {
        for (c = 0; c < size; c++) {
          var cellVal = view.grid[r][c];
          var cellIsMob = isMobCell(cellVal);
          var x = mid(c), y = mid(r), n = pos[r * size + c], sc = 1, sy = 1;
          if (fall) {
            var from = fall.from[r][c];
            if (from !== r) {
              var ms = 150 + (r - from) * 45, q = A.clamp((ft - c * 14) / ms, 0, 1);
              y = mid(from) + (y - mid(from)) * q * q;
              if (q < 1) moving = true;
              else {
                var b = (ft - c * 14 - ms) / 150;
                if (b < 1) { moving = true; sy = 1 - Math.sin(b * Math.PI) * 0.16; y += (1 - sy) * gs * 0.5; }
              }
            }
          }
          if (n) sc = 1.13 + Math.sin(now / 110 - n) * 0.035;
          var dimCell = false;
          if (chain.length && !n) {
            dimCell = chainType === 4 ? (cellVal !== 4 && !cellIsMob) : (cellIsMob || cellVal !== chainType);
          }
          g.globalAlpha = view.enabled ? (dimCell ? 0.5 : 1) : 0.35;
          if (cellIsMob) {
            var ms2 = sc * 1.18; // 몹은 보석보다 크게 (얼굴이 잘 보이게)
            g.drawImage(mobSprite(cellVal.maxHp), x - gs * ms2 / 2, y - gs * ms2 * sy / 2, gs * ms2, gs * ms2 * sy * 1.065);
            g.globalAlpha = view.enabled ? 1 : .55;
            // 체력 배지 (오른쪽 아래 — 얼굴을 가리지 않게)
            var hx = x + gs * 0.29 * sc, hy = y + gs * 0.27 * sc * sy;
            A.ell(g, hx, hy, 8, 8, '#dc2626', 1.6, '#fff');
            A.text(g, String(cellVal.hp), hx, hy + 0.5, 11, '#ffffff', A.INK, 2.5);
            // 작은 남은 횟수 배지 (오른쪽 위)
            var bx = x + gs * 0.30 * sc, by = y - gs * 0.28 * sc * sy;
            A.ell(g, bx, by, 6.8, 6.8, cellVal.turns <= 2 ? '#ef4444' : '#0f172a', 1.6, '#fff');
            A.text(g, String(cellVal.turns), bx, by + 0.5, 9.6, '#fff', A.INK, 2);
            // 줄 긋는 동안 처치/남는 체력 미리보기
            if (n && swordInChain > 0) {
              var remHp = cellVal.hp - swordInChain;
              var px = x - gs * 0.22, py = y - gs * 0.29;
              if (remHp <= 0) {
                A.box(g, px - 12, py - 6.5, 24, 13, 6, '#fde047', 1.6, A.INK);
                A.text(g, '처치', px, py + 0.5, 8.5, A.INK);
              } else {
                A.box(g, px - 12, py - 6.5, 24, 13, 6, '#fb923c', 1.6, A.INK);
                A.text(g, '→' + remHp, px, py + 0.5, 9, '#fff', A.INK, 2.5);
              }
            }
          } else {
            g.drawImage(gem(cellVal), x - gs * sc / 2, y - gs * sc * sy / 2, gs * sc, gs * sc * sy * 1.065);
          }
        }
      }
      g.restore();
      g.globalAlpha = 1;
      if (fall) { if (moving) busy = true; else fall = null; }

      // 이어진 줄 위로 흐르는 빛 + 개수
      if (chain.length > 1) {
        var total = chain.length - 1;
        for (i = 0; i < total; i++) {
          var f = (now / 330 + i) % total, k0 = Math.floor(f), fr = f - k0;
          var ax = mid(chain[k0].c), ay = mid(chain[k0].r), bx = mid(chain[k0 + 1].c), by = mid(chain[k0 + 1].r);
          if (fr > .25 && fr < .75) {
            A.star(g, ax+(bx-ax)*fr, ay+(by-ay)*fr, 5.2,.35,4,fr*3);
            g.fillStyle='#fff'; g.fill();
          }
        }
        var end = chain[chain.length - 1], ok = chain.length >= view.minChain;
        var tx = A.clamp(mid(end.c) + 16, 14, FULL - 14), ty = Math.max(13, mid(end.r) - 17);
        if (isMobCell(view.grid[end.r][end.c])) {
          tx = A.clamp(mid(end.c)-11,12,FULL-12);
          ty = Math.min(FULL-12,mid(end.r)+14);
        }
        A.ell(g, tx, ty, 11, 11, ok ? '#ffd23e' : '#fff', 2.4);
        A.text(g, String(chain.length), tx, ty + 0.5, 14, A.INK);
      }

      // 가끔 반짝
      if (glint) {
        var gt = (now - glint.t) / 520;
        if (gt >= 1) glint = null;
        else {
          busy = true;
          g.globalAlpha = Math.sin(gt * Math.PI);
          A.star(g, mid(glint.c) - 7, mid(glint.r) - 8, 8, 0.25, 4, gt * 1.2);
          g.fillStyle = '#fff'; g.fill();
          g.globalAlpha = 1;
        }
      }

      for (i = bits.length - 1; i >= 0; i--) {
        var p = bits[i], t = (now - p.t) / p.ms;
        if (t >= 1) { bits[i] = bits[bits.length - 1]; bits.pop(); continue; }
        busy = true;
        if (p.ring) {
          g.globalAlpha = 1 - t;
          if (!A.reduced && t<.55) {
            A.star(g,p.x,p.y,22*(1-t*1.8),.32,6,t*2);
            g.fillStyle='#fff'; g.fill();
          }
          A.ell(g, p.x, p.y, 10 + 20 * A.easeOut(t), 10 + 20 * A.easeOut(t), null, 5 * (1 - t) + 0.5, p.c);
          continue;
        }
        p.vy += 330 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = 1 - t * t;
        g.save();
        g.translate(p.x, p.y);
        g.rotate(t * p.spin);
        g.scale(1-t*.5,1-t*.35);
        g.fillStyle = p.c;
        g.beginPath(); g.moveTo(0, -p.s); g.lineTo(p.s * 0.8, p.s * 0.6); g.lineTo(0,p.s); g.lineTo(-p.s * 0.7, 0); g.closePath(); g.fill();
        g.fillStyle='rgba(255,255,255,.72)';
        g.beginPath(); g.moveTo(0,-p.s); g.lineTo(0,p.s); g.lineTo(-p.s*.7,0); g.fill();
        g.restore();
      }
      g.globalAlpha = 1;
      for (i = pops.length - 1; i >= 0; i--) {
        var o = pops[i], u = (now - o.t) / 950;
        if (u >= 1) { pops.splice(i, 1); continue; }
        busy = true;
        g.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1;
        A.text(g, o.s, o.x, o.y - 24 * A.easeOut(u), 20 * A.easeBack(u * 4), o.color || '#ffe45c', A.INK, 6);
        g.globalAlpha = 1;
      }
      if (busy) wake();
      else scheduleGlint();
    }

    function scheduleGlint() {
      if (glintTimer || A.reduced) return;
      glintTimer = root.setTimeout(function () {
        glintTimer = 0;
        if (!on || !view || !view.enabled || document.hidden) return;
        glint = { r: Math.floor(Math.random() * view.size), c: Math.floor(Math.random() * view.size), t: performance.now() };
        wake();
      }, 1500);
    }

    // 지운 칸으로부터 각 보석이 어디서 떨어졌는지 계산(그림용)
    function planFall(cells, size) {
      var gone = {}, from = [], r, c;
      cells.forEach(function (x) { gone[x.r * size + x.c] = true; });
      for (r = 0; r < size; r++) from.push([]);
      for (c = 0; c < size; c++) {
        var w = size - 1;
        for (r = size - 1; r >= 0; r--) if (!gone[r * size + c]) from[w--][c] = r;
        var missing = w + 1;
        for (; w >= 0; w--) from[w][c] = w - missing;
      }
      return from;
    }

    return {
      puzzle: paint,
      disable: function () {
        on = false;
        if (raf) { root.cancelAnimationFrame(raf); raf = 0; }
        if (cv) cv.style.display = 'none';
        if (els) { els.gridEl.style.visibility = ''; els.svgEl.style.visibility = ''; }
        sig = ''; fall = null; bits = []; pops = [];
      },
      events: {
        'puzzle:cleared': function (p) {
          var totalLen = (p.length || 0) + (p.mobCount || 0);
          if (!view || lastChain.length !== totalLen) return;
          var cleared = Array.isArray(p.clearedCells) && p.clearedCells.length ? p.clearedCells : lastChain;
          var now = performance.now(), G = GEM[p.type] || GEM[0], per = A.reduced ? 2 : 6;
          cleared.forEach(function (c) {
            var x = mid(c.c), y = mid(c.r);
            bits.push({ ring: true, x: x, y: y, t: now, ms: 340, c: G.glow });
            for (var k = 0; k < per && bits.length < 130; k++) {
              var a = Math.random() * A.TAU, s = 50 + Math.random() * 110;
              bits.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, s: 3 + Math.random() * 3.5, spin: 8 - Math.random() * 16, c: [G.c[0], G.c[1], '#fff'][k % 3], t: now, ms: 420 + Math.random() * 260 });
            }
          });
          var e = lastChain[lastChain.length - 1];
          var popText = p.coinsEarned > 0 ? ('+' + p.coinsEarned) : '⚔ 베기!';
          pops.push({ s: popText, x: A.clamp(mid(e.c), 30, FULL - 30), y: Math.max(40, mid(e.r)), t: now, color: p.coinsEarned > 0 ? '#ffe45c' : '#ff6b8b' });
          fall = { t: now, from: planFall(cleared, view.size) };
          wake();
        }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
