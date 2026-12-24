/*
 * [레고 조각 3] js/puzzle-board.js — 아래쪽 5×5 선 잇기 퍼즐판 계산·렌더
 * 입력: 포인터/터치 좌표, tuning 값, event-bus (nuke:warning, nuke:impact 등)
 * 출력: puzzle:dragStart, puzzle:dragEnd, puzzle:cleared ({ length, coinsEarned })
 *       선택 입력: opts.mods(보너스 합계표)의 puzzleCoin 만큼 코인이 늘어난다
 * 켜고 끄기: bus.setEnabled('puzzle', false) 시 입력·퍼즐 차단 (자동 코인 모드로 대체됨)
 * 그림 꽂는 자리: setPainter(함수) — render() 끝에 상태(view)를 넘겨준다. 없으면 기본 그림 그대로.
 */
(function (root) {
  'use strict';

  var TILE_TYPES = [
    { id: 0, symbol: '●', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.16)', border: '#38bdf8' },
    { id: 1, symbol: '■', color: '#fb923c', bg: 'rgba(251, 146, 60, 0.16)', border: '#fb923c' },
    { id: 2, symbol: '▲', color: '#4ade80', bg: 'rgba(74, 222, 128, 0.16)', border: '#4ade80' },
    { id: 3, symbol: '◆', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.16)', border: '#c084fc' }
  ];

  function calculateCoins(length, tuning) {
    var t = tuning || root.TUNING_DATA || {};
    var minChain = t.puzzleMinChain || 3;
    if (length < minChain) return 0;
    var table = t.puzzleCoinTable || { 3: 5, 4: 9, 5: 14, extraPerTile: 5 };
    if (Object.prototype.hasOwnProperty.call(table, length)) {
      return table[length];
    }
    var base5 = table[5] || 14;
    var extra = table.extraPerTile || 5;
    if (length > 5) {
      return base5 + (length - 5) * extra;
    }
    return table[3] || 5;
  }

  function createPuzzleBoard(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;
    var swordGem = opts.swordGem || null;

    var mods = opts.mods || { get: function () { return 0; } };

    // 화면 예상값·실제 지급·봇이 모두 이 함수 하나를 쓴다
    function coinsFor(length, type) {
      if (swordGem && swordGem.isEnabled() && type === swordGem.SWORD_TYPE) return 0;
      return Math.round(calculateCoins(length, tuning) * (1 + mods.get('puzzleCoin')));
    }

    function getTileInfo(type) {
      if (swordGem && type === swordGem.SWORD_TYPE) return swordGem.TILE_INFO;
      return TILE_TYPES[type] || TILE_TYPES[0];
    }

    var size = tuning.puzzleGridSize || 5;
    var numTypes = Math.min(tuning.puzzleTypes || 4, TILE_TYPES.length);
    var minChain = tuning.puzzleMinChain || 3;

    var grid = [];
    var chain = [];
    var isDragging = false;
    var nukeAlertActive = false;
    var containerEl = null;
    var gridEl = null;
    var svgEl = null;
    var previewEl = null;
    var nukeBannerEl = null;
    var activePointerId = null;
    var painter = null;
    var boardEl = null;

    // 그림 조각은 화면 상태를 읽기만 한다. 오류가 나면 그림 조각을 떼고 기본 그림을 쓴다.
    function setPainter(fn) {
      painter = typeof fn === 'function' ? fn : null;
      render();
    }

    function callPainter(enabled) {
      if (!painter) return;
      try {
        painter({
          grid: grid,
          chain: chain,
          size: size,
          minChain: minChain,
          enabled: enabled,
          containerEl: containerEl,
          boardEl: boardEl,
          gridEl: gridEl,
          svgEl: svgEl
        });
      } catch (err) {
        painter = null;
        if (gridEl) gridEl.style.visibility = '';
        if (svgEl) svgEl.style.visibility = '';
        if (typeof console !== 'undefined') console.warn('[그림 조각 오류] puzzle → 기본 그림 사용', err);
      }
    }

    function randomType() {
      if (swordGem && swordGem.isEnabled()) {
        return swordGem.pickTile(rng, numTypes);
      }
      return Math.floor(rng() * numTypes);
    }

    function initGrid() {
      grid = [];
      for (var r = 0; r < size; r++) {
        var row = [];
        for (var c = 0; c < size; c++) {
          row.push(randomType());
        }
        grid.push(row);
      }
      ensureValidMove();
    }

    function isAdjacent(r1, c1, r2, c2) {
      var dr = Math.abs(r1 - r2);
      var dc = Math.abs(c1 - c2);
      return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
    }

    function hasValidMove() {
      // 8방향으로 같은 색 3칸 이상 연결 가능한지 BFS로 확인
      var visited = [];
      for (var r = 0; r < size; r++) {
        visited.push(new Array(size).fill(false));
      }
      for (var sr = 0; sr < size; sr++) {
        for (var sc = 0; sc < size; sc++) {
          if (visited[sr][sc]) continue;
          var type = grid[sr][sc];
          var queue = [{ r: sr, c: sc }];
          visited[sr][sc] = true;
          var count = 0;
          while (queue.length > 0) {
            var cur = queue.shift();
            count++;
            if (count >= minChain) return true;
            for (var dr = -1; dr <= 1; dr++) {
              for (var dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                var nr = cur.r + dr;
                var nc = cur.c + dc;
                if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited[nr][nc] && grid[nr][nc] === type) {
                  visited[nr][nc] = true;
                  queue.push({ r: nr, c: nc });
                }
              }
            }
          }
        }
      }
      return false;
    }

    function ensureValidMove() {
      var tries = 0;
      while (!hasValidMove() && tries < 20) {
        for (var r = 0; r < size; r++) {
          for (var c = 0; c < size; c++) {
            grid[r][c] = randomType();
          }
        }
        tries++;
      }
      if (!hasValidMove()) {
        // 최소 1개의 3칸 연결 강제 보장
        var t = randomType();
        grid[0][0] = t;
        grid[0][1] = t;
        grid[0][2] = t;
      }
    }

    function inChain(r, c) {
      for (var i = 0; i < chain.length; i++) {
        if (chain[i].r === r && chain[i].c === c) return i;
      }
      return -1;
    }

    function startDrag(r, c) {
      if (bus && !bus.isEnabled('puzzle')) return false;
      if (r < 0 || r >= size || c < 0 || c >= size) return false;
      isDragging = true;
      chain = [{ r: r, c: c }];
      if (bus) {
        bus.emit('puzzle:dragStart', { start: { r: r, c: c } });
      }
      render();
      return true;
    }

    function extendDrag(r, c) {
      if (!isDragging || chain.length === 0) return false;
      if (bus && !bus.isEnabled('puzzle')) return false;
      if (r < 0 || r >= size || c < 0 || c >= size) return false;

      var last = chain[chain.length - 1];
      if (last.r === r && last.c === c) return false;

      // 바로 직전 칸으로 되돌아가면 마지막 칸 취소
      if (chain.length >= 2) {
        var prev = chain[chain.length - 2];
        if (prev.r === r && prev.c === c) {
          chain.pop();
          render();
          return true;
        }
      }

      if (inChain(r, c) !== -1) return false;
      if (!isAdjacent(last.r, last.c, r, c)) return false;

      var first = chain[0];
      if (grid[r][c] !== grid[first.r][first.c]) return false;

      chain.push({ r: r, c: c });
      render();
      return true;
    }

    function applyGravityAndRefill(clearedCells) {
      var clearedSet = {};
      for (var i = 0; i < clearedCells.length; i++) {
        clearedSet[clearedCells[i].r + ',' + clearedCells[i].c] = true;
      }

      for (var c = 0; c < size; c++) {
        var kept = [];
        for (var r = size - 1; r >= 0; r--) {
          if (!clearedSet[r + ',' + c]) {
            kept.push(grid[r][c]);
          }
        }
        var writeRow = size - 1;
        for (var k = 0; k < kept.length; k++) {
          grid[writeRow--][c] = kept[k];
        }
        while (writeRow >= 0) {
          grid[writeRow--][c] = randomType();
        }
      }
      ensureValidMove();
    }

    function endDrag() {
      if (!isDragging) return { cleared: false, length: 0, coinsEarned: 0 };
      isDragging = false;
      var currentChain = chain.slice();
      chain = [];

      if (bus) {
        bus.emit('puzzle:dragEnd', { length: currentChain.length });
      }

      if (bus && !bus.isEnabled('puzzle')) {
        render();
        return { cleared: false, length: 0, coinsEarned: 0 };
      }

      if (currentChain.length >= minChain) {
        // 같은 모양 검증
        var baseType = grid[currentChain[0].r][currentChain[0].c];
        var valid = true;
        for (var i = 1; i < currentChain.length; i++) {
          if (grid[currentChain[i].r][currentChain[i].c] !== baseType) {
            valid = false;
            break;
          }
        }
        if (valid) {
          var isSword = Boolean(swordGem && swordGem.isEnabled() && baseType === swordGem.SWORD_TYPE);
          var coins = isSword ? 0 : coinsFor(currentChain.length, baseType);
          applyGravityAndRefill(currentChain);
          if (bus) {
            bus.emit('puzzle:cleared', {
              length: currentChain.length,
              coinsEarned: coins,
              type: baseType,
              isSword: isSword
            });
          }
          render();
          return { cleared: true, length: currentChain.length, coinsEarned: coins, isSword: isSword };
        }
      }

      render();
      return { cleared: false, length: currentChain.length, coinsEarned: 0 };
    }

    function restoreGrid(savedGrid) {
      if (!Array.isArray(savedGrid) || savedGrid.length !== size) {
        initGrid();
        return false;
      }
      var swordOn = Boolean(swordGem && swordGem.isEnabled());
      var next = [];
      for (var r = 0; r < size; r++) {
        if (!Array.isArray(savedGrid[r]) || savedGrid[r].length !== size) {
          initGrid();
          return false;
        }
        var row = [];
        for (var c = 0; c < size; c++) {
          var v = savedGrid[r][c];
          if (swordGem && v === swordGem.SWORD_TYPE) {
            row.push(swordOn ? v : Math.floor(rng() * numTypes));
          } else if (typeof v === 'number' && v >= 0 && v < numTypes && Math.floor(v) === v) {
            row.push(v);
          } else {
            initGrid();
            return false;
          }
        }
        next.push(row);
      }
      grid = next;
      ensureValidMove();
      return true;
    }

    function setGridForTest(newGrid) {
      grid = newGrid.map(function (row) {
        return row.slice();
      });
      size = grid.length;
    }

    function getGrid() {
      return grid.map(function (row) {
        return row.slice();
      });
    }

    function getCellFromPoint(clientX, clientY) {
      if (!gridEl) return null;
      var rect = gridEl.getBoundingClientRect();
      if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
        return null;
      }
      var col = Math.floor(((clientX - rect.left) / rect.width) * size);
      var row = Math.floor(((clientY - rect.top) / rect.height) * size);
      if (row < 0 || row >= size || col < 0 || col >= size) return null;
      return { r: row, c: col };
    }

    function render() {
      if (!containerEl || !gridEl) return;
      var enabled = !bus || bus.isEnabled('puzzle');

      if (nukeBannerEl) {
        nukeBannerEl.style.display = nukeAlertActive && enabled ? 'flex' : 'none';
      }

      var cells = gridEl.children;
      for (var r = 0; r < size; r++) {
        for (var c = 0; c < size; c++) {
          var idx = r * size + c;
          var cellEl = cells[idx];
          if (!cellEl) continue;
          var type = grid[r][c];
          var info = getTileInfo(type);
          var selectedIdx = inChain(r, c);

          cellEl.textContent = info.symbol;
          cellEl.style.color = info.color;
          cellEl.style.background = selectedIdx !== -1 ? info.border : info.bg;
          cellEl.style.borderColor = selectedIdx !== -1 ? '#ffffff' : info.border;
          if (selectedIdx !== -1) {
            cellEl.style.color = '#0f172a';
            cellEl.style.transform = 'scale(1.08)';
          } else {
            cellEl.style.transform = 'scale(1)';
          }
          cellEl.style.opacity = enabled ? '1' : '0.35';
        }
      }

      // 연결선 SVG 업데이트
      if (svgEl) {
        while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
        if (chain.length >= 2) {
          var points = [];
          for (var i = 0; i < chain.length; i++) {
            var px = ((chain[i].c + 0.5) / size) * 100;
            var py = ((chain[i].r + 0.5) / size) * 100;
            points.push(px + ',' + py);
          }
          var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
          poly.setAttribute('points', points.join(' '));
          poly.setAttribute('fill', 'none');
          var lineColor = getTileInfo(grid[chain[0].r][chain[0].c]).color;
          poly.setAttribute('stroke', lineColor);
          poly.setAttribute('stroke-width', '3.5');
          poly.setAttribute('stroke-linecap', 'round');
          poly.setAttribute('stroke-linejoin', 'round');
          svgEl.appendChild(poly);
        }
      }

      if (previewEl) {
        if (!enabled) {
          previewEl.textContent = '퍼즐 꺼짐: 자동 코인 +' + (tuning.autoCoinPerSec || 1) + '/초';
        } else if (chain.length >= minChain) {
          var chainType = grid[chain[0].r][chain[0].c];
          if (swordGem && swordGem.isEnabled() && chainType === swordGem.SWORD_TYPE) {
            previewEl.textContent = '⚔ ' + chain.length + '칸 연결! 맨 앞 ' + swordGem.calcTargets(chain.length) + '명 베기';
          } else {
            var est = coinsFor(chain.length, chainType);
            previewEl.textContent = chain.length + '칸 연결 중! 예상 보상: +' + est + ' 🪙';
          }
        } else if (chain.length > 0) {
          previewEl.textContent = chain.length + '칸 (' + minChain + '칸 이상 잇기)';
        } else {
          previewEl.textContent = '같은 모양 3개↑ 잇기';
        }
      }

      callPainter(enabled);
    }

    function mount(el) {
      containerEl = el;
      containerEl.innerHTML = '';
      containerEl.style.position = 'relative';
      containerEl.style.display = 'flex';
      containerEl.style.flexDirection = 'column';
      containerEl.style.alignItems = 'center';
      containerEl.style.justifyContent = 'space-between';
      containerEl.style.touchAction = 'none';
      containerEl.style.userSelect = 'none';

      var boardWrap = document.createElement('div');
      boardEl = boardWrap;
      boardWrap.className = 'pz-board'; // 크기는 index.html의 .pz-board가 정한다(화면에 맞춰 커짐)
      boardWrap.style.touchAction = 'none';

      gridEl = document.createElement('div');
      gridEl.style.display = 'grid';
      gridEl.style.gridTemplateColumns = 'repeat(' + size + ', 1fr)';
      gridEl.style.gridTemplateRows = 'repeat(' + size + ', 1fr)';
      gridEl.style.gap = '4px';
      gridEl.style.width = '100%';
      gridEl.style.height = '100%';
      gridEl.style.position = 'relative';
      gridEl.style.zIndex = '1';

      for (var i = 0; i < size * size; i++) {
        var cell = document.createElement('div');
        cell.style.display = 'flex';
        cell.style.alignItems = 'center';
        cell.style.justifyContent = 'center';
        cell.style.borderRadius = '8px';
        cell.style.border = '1.5px solid #334155';
        cell.style.fontSize = '18px';
        cell.style.fontWeight = '700';
        cell.style.transition = 'transform 0.08s ease';
        cell.style.pointerEvents = 'none';
        gridEl.appendChild(cell);
      }

      svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svgEl.setAttribute('viewBox', '0 0 100 100');
      svgEl.style.position = 'absolute';
      svgEl.style.inset = '0';
      svgEl.style.width = '100%';
      svgEl.style.height = '100%';
      svgEl.style.pointerEvents = 'none';
      svgEl.style.zIndex = '2';

      nukeBannerEl = document.createElement('div');
      nukeBannerEl.textContent = '⚠ 위쪽 핵 대피 우선!';
      nukeBannerEl.style.position = 'absolute';
      nukeBannerEl.style.top = '4px';
      nukeBannerEl.style.left = '50%';
      nukeBannerEl.style.transform = 'translateX(-50%)';
      nukeBannerEl.style.background = 'rgba(220, 38, 38, 0.88)';
      nukeBannerEl.style.color = '#fff';
      nukeBannerEl.style.fontSize = '11px';
      nukeBannerEl.style.fontWeight = '700';
      nukeBannerEl.style.padding = '2px 8px';
      nukeBannerEl.style.borderRadius = '999px';
      nukeBannerEl.style.zIndex = '3';
      nukeBannerEl.style.pointerEvents = 'none';
      nukeBannerEl.style.display = 'none';

      boardWrap.appendChild(gridEl);
      boardWrap.appendChild(svgEl);
      boardWrap.appendChild(nukeBannerEl);

      previewEl = document.createElement('div');
      previewEl.style.fontSize = '11px';
      previewEl.style.color = '#cbd5e1';
      previewEl.style.marginTop = '4px';
      previewEl.style.textAlign = 'center';

      containerEl.appendChild(boardWrap);
      containerEl.appendChild(previewEl);

      boardWrap.addEventListener('pointerdown', function (e) {
        if (activePointerId !== null) return;
        var cell = getCellFromPoint(e.clientX, e.clientY);
        if (!cell) return;
        activePointerId = e.pointerId;
        if (boardWrap.setPointerCapture) {
          try { boardWrap.setPointerCapture(e.pointerId); } catch (_) {}
        }
        startDrag(cell.r, cell.c);
      });

      boardWrap.addEventListener('pointermove', function (e) {
        if (activePointerId !== e.pointerId) return;
        var cell = getCellFromPoint(e.clientX, e.clientY);
        if (!cell) return;
        if (root.CoordDragFill && (!bus || bus.isEnabled('dragFill')) && chain.length > 0) {
          var last = chain[chain.length - 1];
          if (Math.abs(cell.r - last.r) > 1 || Math.abs(cell.c - last.c) > 1) {
            var steps = root.CoordDragFill.traceSteps(last.r, last.c, cell.r, cell.c, size);
            for (var s = 0; s < steps.length; s++) {
              if (!extendDrag(steps[s].r, steps[s].c)) break;
            }
            return;
          }
        }
        extendDrag(cell.r, cell.c);
      });

      function handlePointerFinish(e) {
        if (activePointerId !== e.pointerId) return;
        activePointerId = null;
        if (boardWrap.releasePointerCapture) {
          try { boardWrap.releasePointerCapture(e.pointerId); } catch (_) {}
        }
        if (e.type === 'pointercancel') chain = []; // 취소된 손동작은 보상 없이 끝낸다
        endDrag();
      }

      boardWrap.addEventListener('pointerup', handlePointerFinish);
      boardWrap.addEventListener('pointercancel', handlePointerFinish);

      render();
    }

    if (bus) {
      bus.on('nuke:warning', function () {
        nukeAlertActive = true;
        render();
      }, 'puzzle');
      bus.on('nuke:impact', function () {
        nukeAlertActive = false;
        render();
      }, 'puzzle');
      bus.on('wave:cleared', function () {
        nukeAlertActive = false;
        render();
      }, 'puzzle');
      bus.on('game:over', function () {
        nukeAlertActive = false;
        if (isDragging) endDrag();
        render();
      }, 'puzzle');
      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'puzzle') render();
        if (env.payload.module === 'swordGem') {
          if (!env.payload.enabled && swordGem) {
            for (var r = 0; r < size; r++) {
              for (var c = 0; c < size; c++) {
                if (grid[r][c] === swordGem.SWORD_TYPE) {
                  grid[r][c] = Math.floor(rng() * numTypes);
                }
              }
            }
            ensureValidMove();
          }
          render();
        }
      });
    }

    initGrid();

    return {
      calculateCoins: coinsFor,
      startDrag: startDrag,
      extendDrag: extendDrag,
      endDrag: endDrag,
      getGrid: getGrid,
      restoreGrid: restoreGrid,
      setGridForTest: setGridForTest,
      hasValidMove: hasValidMove,
      initGrid: initGrid,
      mount: mount,
      setPainter: setPainter,
      render: render
    };
  }

  var api = {
    createPuzzleBoard: createPuzzleBoard,
    calculateCoins: calculateCoins,
    TILE_TYPES: TILE_TYPES
  };

  root.CoordPuzzleBoard = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
