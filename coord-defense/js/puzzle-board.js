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
    var boardMob = opts.boardMob || null;
    var currentWave = 1;
    var whyShownThisDrag = false;

    function mobOn() {
      return Boolean(boardMob && boardMob.isEnabled() && swordGem && swordGem.isEnabled());
    }

    function isMob(v) {
      return Boolean(v && typeof v === 'object' && v.kind === 'mob');
    }

    function isSword(v) {
      return Boolean(swordGem && swordGem.isEnabled() && v === swordGem.SWORD_TYPE);
    }

    var mods = opts.mods || { get: function () { return 0; } };

    // 화면 예상값·실제 지급·봇이 모두 이 함수 하나를 쓴다
    function coinsFor(length, type) {
      if (isMob(type)) return 0;
      if (swordGem && swordGem.isEnabled() && type === swordGem.SWORD_TYPE) return 0;
      var base = calculateCoins(length, tuning);
      if (base <= 0) return 0;
      return Math.max(1, Math.round(base * Math.max(0.1, 1 + mods.get('puzzleCoin'))));
    }

    function getTileInfo(type) {
      if (isMob(type)) {
        return {
          id: 'mob',
          symbol: '👾' + type.hp + '(' + type.turns + ')',
          color: '#f43f5e',
          bg: 'rgba(190, 24, 93, 0.26)',
          border: '#fb7185',
          isMob: true
        };
      }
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
    var escapeNote = ''; // 몹을 놓친 이유를 다음 줄을 긋기 전까지 보여 준다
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

    function randomNonMobType() {
      if (swordGem && swordGem.isEnabled()) {
        return swordGem.pickTile(rng, numTypes);
      }
      return Math.floor(rng() * numTypes);
    }

    function randomType(allowMob) {
      if (allowMob !== false && mobOn() && boardMob.shouldSpawnOnRefill(rng, grid)) {
        return boardMob.createMob(currentWave);
      }
      return randomNonMobType();
    }

    function initGrid() {
      currentWave = 1;
      grid = [];
      for (var r = 0; r < size; r++) {
        var row = [];
        grid.push(row); // 채우는 줄도 몹 상한에 세어지도록 먼저 넣는다
        for (var c = 0; c < size; c++) {
          row.push(randomType());
        }
      }
      ensureValidMove();
    }

    function isAdjacent(r1, c1, r2, c2) {
      var dr = Math.abs(r1 - r2);
      var dc = Math.abs(c1 - c2);
      return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
    }

    function hasValidMove() {
      // 8방향으로 같은 색 3칸 이상, 또는 칼+몹(칼 1개 이상) 3칸 이상 연결 가능한지 BFS로 확인
      var visited = [];
      for (var r = 0; r < size; r++) {
        visited.push(new Array(size).fill(false));
      }
      for (var sr = 0; sr < size; sr++) {
        for (var sc = 0; sc < size; sc++) {
          if (visited[sr][sc]) continue;
          var startCell = grid[sr][sc];
          var battleMode = isSword(startCell) || isMob(startCell);
          var queue = [{ r: sr, c: sc }];
          visited[sr][sc] = true;
          var count = 0;
          var swordCount = 0;
          while (queue.length > 0) {
            var cur = queue.shift();
            var curCell = grid[cur.r][cur.c];
            count++;
            if (isSword(curCell)) swordCount++;
            if (battleMode ? (count >= minChain && swordCount >= 1) : (count >= minChain)) return true;
            for (var dr = -1; dr <= 1; dr++) {
              for (var dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                var nr = cur.r + dr;
                var nc = cur.c + dc;
                if (nr < 0 || nr >= size || nc < 0 || nc >= size || visited[nr][nc]) continue;
                var nextCell = grid[nr][nc];
                var match = battleMode ? (isSword(nextCell) || isMob(nextCell)) : (!isMob(nextCell) && nextCell === startCell);
                if (match) {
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
        var existingMobs = [];
        for (var r = 0; r < size; r++) {
          for (var c = 0; c < size; c++) {
            if (isMob(grid[r][c])) existingMobs.push(grid[r][c]);
          }
        }
        var spots = [];
        for (var r2 = 0; r2 < size; r2++) {
          for (var c2 = 0; c2 < size; c2++) {
            grid[r2][c2] = randomNonMobType();
            spots.push({ r: r2, c: c2 });
          }
        }
        for (var m = 0; m < existingMobs.length && spots.length > 0; m++) {
          var pick = Math.floor(rng() * spots.length);
          var sp = spots.splice(pick, 1)[0];
          grid[sp.r][sp.c] = existingMobs[m];
        }
        tries++;
      }
      if (!hasValidMove()) {
        // 몹을 지우지 않고 인접한 비-몹 3칸에 같은 보석을 배치
        var t = Math.floor(rng() * numTypes);
        var placed = false;
        for (var rr = 0; rr < size && !placed; rr++) {
          for (var cc = 0; cc <= size - 3 && !placed; cc++) {
            if (!isMob(grid[rr][cc]) && !isMob(grid[rr][cc + 1]) && !isMob(grid[rr][cc + 2])) {
              grid[rr][cc] = t;
              grid[rr][cc + 1] = t;
              grid[rr][cc + 2] = t;
              placed = true;
            }
          }
        }
        if (!placed) {
          for (var c3 = 0; c3 < size && !placed; c3++) {
            for (var r3 = 0; r3 <= size - 3 && !placed; r3++) {
              if (!isMob(grid[r3][c3]) && !isMob(grid[r3 + 1][c3]) && !isMob(grid[r3 + 2][c3])) {
                grid[r3][c3] = t;
                grid[r3 + 1][c3] = t;
                grid[r3 + 2][c3] = t;
                placed = true;
              }
            }
          }
        }
      }
    }

    function inChain(r, c) {
      for (var i = 0; i < chain.length; i++) {
        if (chain[i].r === r && chain[i].c === c) return i;
      }
      return -1;
    }

    function analyzeChain(cells) {
      var hasGem = false, hasMob = false, hasSword = false, gemType = null;
      var swordCount = 0, mobCount = 0, gemCount = 0;
      for (var i = 0; i < cells.length; i++) {
        var v = grid[cells[i].r][cells[i].c];
        if (isMob(v)) {
          hasMob = true;
          mobCount++;
        } else if (isSword(v)) {
          hasSword = true;
          swordCount++;
        } else {
          if (!hasGem) gemType = v;
          hasGem = true;
          gemCount++;
        }
      }
      return {
        hasGem: hasGem,
        hasMob: hasMob,
        hasSword: hasSword,
        gemType: gemType,
        swordCount: swordCount,
        mobCount: mobCount,
        gemCount: gemCount
      };
    }

    function canAppendToChain(cand, info) {
      if (isMob(cand)) return !info.hasGem;
      if (isSword(cand)) return !info.hasGem;
      return !info.hasMob && !info.hasSword && (!info.hasGem || cand === info.gemType);
    }

    function showWhy(kind) {
      if (!root.CoordWhyNot || (bus && !bus.isEnabled('whyNot'))) return;
      var msg = root.CoordWhyNot.getReason(kind);
      if (msg) root.CoordWhyNot.show(msg, { durationMs: 1400 });
    }

    function startDrag(r, c) {
      escapeNote = '';
      if (bus && !bus.isEnabled('puzzle')) return false;
      if (r < 0 || r >= size || c < 0 || c >= size) return false;
      isDragging = true;
      whyShownThisDrag = false;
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

      var cand = grid[r][c];
      var info = analyzeChain(chain);
      if (!canAppendToChain(cand, info)) {
        if (!whyShownThisDrag && ((info.hasGem && isMob(cand)) || (info.hasMob && !isMob(cand) && !isSword(cand)))) {
          whyShownThisDrag = true;
          showWhy('puzzleMobMix');
        }
        return false;
      }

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
        var info = analyzeChain(currentChain);
        // 줄 전체 검증: 보석+몹 혼용 불가, 몹만(칼 0개) 불가, 보석+칼 혼용 불가
        var validMix = !(info.hasGem && (info.hasMob || info.hasSword));
        if (validMix && info.hasGem) {
          for (var gi = 1; gi < currentChain.length; gi++) {
            if (grid[currentChain[gi].r][currentChain[gi].c] !== info.gemType) {
              validMix = false;
              break;
            }
          }
        }
        if (validMix && info.hasMob && info.swordCount === 0) {
          showWhy('puzzleMobNeedSword');
          render();
          return { cleared: false, length: currentChain.length, coinsEarned: 0 };
        }
        if (validMix) {
          var isBattle = info.hasSword || info.hasMob;
          var clearedCells = [];
          var killedMobs = 0;
          var coins = 0;

          if (!isBattle) {
            coins = coinsFor(currentChain.length, info.gemType);
            clearedCells = currentChain.slice();
          } else {
            var dmg = info.swordCount;
            var killCoins = mobOn() ? (boardMob.getConfig().killCoins || 2) : 2;
            for (var ci = 0; ci < currentChain.length; ci++) {
              var cellPos = currentChain[ci];
              var cellVal = grid[cellPos.r][cellPos.c];
              if (isMob(cellVal)) {
                cellVal.hp -= dmg;
                if (cellVal.hp <= 0) {
                  killedMobs++;
                  clearedCells.push(cellPos);
                }
              } else {
                clearedCells.push(cellPos);
              }
            }
            coins = killedMobs * killCoins;
          }

          // 판에 남은 몹들의 압박 횟수 감소 (0 이하가 되면 성 체력 -1 후 사라짐)
          var clearedMap = {};
          for (var cm = 0; cm < clearedCells.length; cm++) {
            clearedMap[clearedCells[cm].r + ',' + clearedCells[cm].c] = true;
          }
          var escapedCount = 0;
          for (var mr = 0; mr < size; mr++) {
            for (var mc = 0; mc < size; mc++) {
              if (clearedMap[mr + ',' + mc]) continue;
              var mCell = grid[mr][mc];
              if (isMob(mCell)) {
                mCell.turns -= 1;
                if (mCell.turns <= 0) {
                  escapedCount++;
                  clearedCells.push({ r: mr, c: mc });
                }
              }
            }
          }

          if (escapedCount > 0) escapeNote = '👾 몹을 놓쳤어요! 성 ♥ -' + escapedCount;
          applyGravityAndRefill(clearedCells);
          var emitLen = isBattle ? info.swordCount : currentChain.length;
          var emitType = isBattle ? swordGem.SWORD_TYPE : info.gemType;
          if (bus) {
            bus.emit('puzzle:cleared', {
              length: emitLen,
              mobCount: info.mobCount,
              killedMobs: killedMobs,
              coinsEarned: coins,
              type: emitType,
              isSword: isBattle,
              clearedCells: clearedCells
            });
            if (escapedCount > 0) {
              bus.emit('wave:damage', { amount: escapedCount, via: 'boardMob' });
            }
          }
          render();
          return {
            cleared: true,
            length: emitLen,
            mobCount: info.mobCount,
            killedMobs: killedMobs,
            coinsEarned: coins,
            isSword: isBattle
          };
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
      var mobAllowed = mobOn();
      var next = [];
      for (var r = 0; r < size; r++) {
        if (!Array.isArray(savedGrid[r]) || savedGrid[r].length !== size) {
          initGrid();
          return false;
        }
        var row = [];
        for (var c = 0; c < size; c++) {
          var v = savedGrid[r][c];
          if (v && typeof v === 'object' && v.kind === 'mob') {
            row.push(mobAllowed ? boardMob.normalizeMobCell(v) : Math.floor(rng() * numTypes));
          } else if (swordGem && v === swordGem.SWORD_TYPE) {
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
        return row.map(function (cell) {
          return isMob(cell) ? Object.assign({}, cell) : cell;
        });
      });
      size = grid.length;
    }

    function getGrid() {
      return grid.map(function (row) {
        return row.map(function (cell) {
          return isMob(cell) ? Object.assign({}, cell) : cell;
        });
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
          var chainInfo = analyzeChain(chain);
          var lineColor = (chainInfo.hasSword || chainInfo.hasMob) ? '#f43f5e' : getTileInfo(grid[chain[0].r][chain[0].c]).color;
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
        } else if (chain.length > 0) {
          var pInfo = analyzeChain(chain);
          if (pInfo.hasMob) {
            if (pInfo.swordCount === 0) {
              previewEl.textContent = '⚔ 칼을 1개 이상 함께 이어야 잡아요!';
            } else if (chain.length >= minChain) {
              var slashMsg = pInfo.swordCount >= minChain ? (' + 맨 앞 ' + swordGem.calcTargets(pInfo.swordCount) + '명 베기') : '';
              previewEl.textContent = '⚔ 칼 ' + pInfo.swordCount + ' · 몹 ' + pInfo.mobCount + '마리 (피해 ' + pInfo.swordCount + slashMsg + ')';
            } else {
              previewEl.textContent = chain.length + '칸 (' + minChain + '칸 이상 잇기)';
            }
          } else if (chain.length >= minChain) {
            var chainType = grid[chain[0].r][chain[0].c];
            if (swordGem && swordGem.isEnabled() && chainType === swordGem.SWORD_TYPE) {
              previewEl.textContent = '⚔ ' + chain.length + '칸 연결! 맨 앞 ' + swordGem.calcTargets(chain.length) + '명 베기';
            } else {
              var est = coinsFor(chain.length, chainType);
              previewEl.textContent = chain.length + '칸 연결 중! 예상 보상: +' + est + ' 🪙';
            }
          } else {
            previewEl.textContent = chain.length + '칸 (' + minChain + '칸 이상 잇기)';
          }
        } else {
          var hasMob = mobOn() && boardMob.countMobs(grid) > 0;
          previewEl.textContent = escapeNote || (hasMob ? '⚔ 칼과 👾 몹을 이어 잡아요' : '같은 모양 3개↑ 잇기');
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
      bus.on('wave:started', function (e) {
        var p = e.payload || {};
        if (typeof p.wave === 'number' && p.wave >= 1) {
          currentWave = p.wave;
        }
        if (!p.resumed && mobOn() && boardMob.countMobs(grid) === 0) {
          var gemSpots = [];
          var fallbackSpots = [];
          for (var r = 0; r < size; r++) {
            for (var c = 0; c < size; c++) {
              if (!isMob(grid[r][c])) {
                if (!isSword(grid[r][c])) gemSpots.push({ r: r, c: c });
                else fallbackSpots.push({ r: r, c: c });
              }
            }
          }
          var pool = gemSpots.length > 0 ? gemSpots : fallbackSpots;
          if (pool.length > 0) {
            var pick = pool[Math.floor(rng() * pool.length)];
            grid[pick.r][pick.c] = boardMob.createMob(currentWave);
            ensureValidMove();
            render();
          }
        }
      }, 'puzzle');
      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'puzzle') render();
        if (env.payload.module === 'swordGem' || env.payload.module === 'boardMob') {
          if (!env.payload.enabled) {
            var changed = false;
            for (var r = 0; r < size; r++) {
              for (var c = 0; c < size; c++) {
                if (env.payload.module === 'swordGem' && swordGem && grid[r][c] === swordGem.SWORD_TYPE) {
                  grid[r][c] = Math.floor(rng() * numTypes);
                  changed = true;
                } else if (isMob(grid[r][c])) {
                  grid[r][c] = Math.floor(rng() * numTypes);
                  changed = true;
                }
              }
            }
            if (changed) ensureValidMove();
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
