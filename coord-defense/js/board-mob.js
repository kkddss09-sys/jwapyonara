/*
 * [레고 조각] js/board-mob.js — 퍼즐판에 섞여 나오는 판 몹 (칼과 이어서 처치)
 * 입력: createBoardMob({ bus, tuning, swordGem })
 *       이벤트 wave:started (wave, resumed)
 * 출력: isEnabled() · getConfig() · getWaveHp(wave) · createMob(wave) · isMobCell(cell)
 *       countMobs(grid) · shouldSpawnOnRefill(rng, grid) · cloneCell(cell) · normalizeMobCell(cell) · cellSig(cell)
 * 켜고 끄기: bus.setEnabled('boardMob', false) 또는 swordGem 끔 또는 파일 삭제 → 판 몹 없이 기존 게임과 완전히 같다
 */
(function (root) {
  'use strict';

  var DEFAULT_CFG = {
    rate: 0.12,
    maxOnBoard: 3,
    hpByWave: [
      { fromWave: 11, hp: 4 },
      { fromWave: 6, hp: 3 },
      { fromWave: 1, hp: 2 }
    ],
    maxTurns: 6,
    killCoins: 2
  };

  function readConfig(tuning) {
    var t = tuning || root.TUNING_DATA || {};
    var bm = t.boardMob || {};
    var hpList = Array.isArray(bm.hpByWave) && bm.hpByWave.length ? bm.hpByWave.slice() : DEFAULT_CFG.hpByWave.slice();
    hpList.sort(function (a, b) { return (b.fromWave || 1) - (a.fromWave || 1); });
    return {
      rate: typeof bm.rate === 'number' ? bm.rate : DEFAULT_CFG.rate,
      maxOnBoard: typeof bm.maxOnBoard === 'number' ? bm.maxOnBoard : DEFAULT_CFG.maxOnBoard,
      hpByWave: hpList,
      maxTurns: typeof bm.maxTurns === 'number' ? bm.maxTurns : DEFAULT_CFG.maxTurns,
      killCoins: typeof bm.killCoins === 'number' ? bm.killCoins : DEFAULT_CFG.killCoins
    };
  }

  function isMobCell(cell) {
    return Boolean(cell && typeof cell === 'object' && cell.kind === 'mob');
  }

  function cloneCell(cell) {
    return isMobCell(cell) ? Object.assign({}, cell) : cell;
  }

  function cellSig(cell) {
    if (!isMobCell(cell)) return String(cell);
    return 'm' + cell.hp + '/' + (cell.maxHp || cell.hp) + ':' + cell.turns;
  }

  function createBoardMob(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var swordGem = opts.swordGem || null;
    var currentWave = 1;

    function isEnabled() {
      if (bus && (!bus.isEnabled('boardMob') || !bus.isEnabled('swordGem'))) return false;
      if (swordGem && typeof swordGem.isEnabled === 'function' && !swordGem.isEnabled()) return false;
      if (!swordGem && bus && root.CoordSwordGem === undefined) return false;
      return true;
    }

    function getConfig() {
      return readConfig(tuning);
    }

    function getWaveHp(waveNum) {
      var w = Number(waveNum) || currentWave || 1;
      var cfg = getConfig();
      for (var i = 0; i < cfg.hpByWave.length; i++) {
        if (w >= (cfg.hpByWave[i].fromWave || 1)) {
          return Math.max(1, Number(cfg.hpByWave[i].hp) || 2);
        }
      }
      return 2;
    }

    function createMob(waveNum) {
      var cfg = getConfig();
      var hp = getWaveHp(waveNum);
      return {
        kind: 'mob',
        hp: hp,
        maxHp: hp,
        turns: cfg.maxTurns
      };
    }

    function normalizeMobCell(cell) {
      if (!isMobCell(cell)) return null;
      var cfg = getConfig();
      var maxHp = Math.max(1, Math.floor(Number(cell.maxHp) || Number(cell.hp) || getWaveHp(currentWave)));
      var hp = Math.max(1, Math.min(maxHp, Math.floor(Number(cell.hp) || maxHp)));
      var turns = Math.max(1, Math.min(cfg.maxTurns, Math.floor(Number(cell.turns) || cfg.maxTurns)));
      return {
        kind: 'mob',
        hp: hp,
        maxHp: maxHp,
        turns: turns
      };
    }

    function countMobs(grid) {
      if (!Array.isArray(grid)) return 0;
      var cnt = 0;
      for (var r = 0; r < grid.length; r++) {
        var row = grid[r];
        if (!Array.isArray(row)) continue;
        for (var c = 0; c < row.length; c++) {
          if (isMobCell(row[c])) cnt++;
        }
      }
      return cnt;
    }

    function shouldSpawnOnRefill(rng, grid) {
      if (!isEnabled()) return false;
      var cfg = getConfig();
      if (cfg.rate <= 0 || cfg.maxOnBoard <= 0) return false;
      if (countMobs(grid) >= cfg.maxOnBoard) return false;
      var rand = typeof rng === 'function' ? rng : Math.random;
      return rand() < cfg.rate;
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        var p = e.payload || {};
        if (typeof p.wave === 'number' && p.wave >= 1) {
          currentWave = p.wave;
        }
      }, 'boardMob');
    }

    return {
      isEnabled: isEnabled,
      getConfig: getConfig,
      getWaveHp: getWaveHp,
      createMob: createMob,
      isMobCell: isMobCell,
      cloneCell: cloneCell,
      normalizeMobCell: normalizeMobCell,
      countMobs: countMobs,
      shouldSpawnOnRefill: shouldSpawnOnRefill,
      cellSig: cellSig
    };
  }

  var api = {
    isMobCell: isMobCell,
    cloneCell: cloneCell,
    cellSig: cellSig,
    createBoardMob: createBoardMob
  };

  root.CoordBoardMob = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
