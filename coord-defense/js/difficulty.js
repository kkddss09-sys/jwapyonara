/*
 * [레고 조각] js/difficulty.js — 난이도 4단계 표와 선택 상태
 * 입력: createDifficulty({ bus, tuning }) · select(id) · get() · getList(isUnlockedFn)
 * 출력: 난이도 설정({ id, name, waveHpGrowth, nukeWaves, xpMult, req, color }) · difficulty:changed
 * 켜고 끄기: bus.setEnabled('difficulty', false) 또는 파일 삭제 → 항상 보통(normal)으로 돈다
 */
(function (root) {
  'use strict';

  var DIFFS = [
    { id: 'easy', name: '쉬움', waveHpGrowth: 1.36, nukeWaves: [3, 6, 9], xpMult: 0.8, req: null, color: '#3fbf7a' },
    { id: 'normal', name: '보통', waveHpGrowth: 1.45, nukeWaves: [3, 6, 9], xpMult: 1.0, req: null, color: '#38bdf8' },
    { id: 'hard', name: '어려움', waveHpGrowth: 1.51, nukeWaves: [2, 4, 6, 8, 10], xpMult: 1.3, req: 'normal', color: '#f97316' },
    { id: 'hell', name: '지옥', waveHpGrowth: 1.60, nukeWaves: [2, 4, 6, 8, 10], xpMult: 1.6, req: 'hard', color: '#ef4444' }
  ];

  function byId(id) {
    for (var i = 0; i < DIFFS.length; i++) {
      if (DIFFS[i].id === id) return DIFFS[i];
    }
    return null;
  }

  function createDifficulty(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var normalDefault = {
      id: 'normal',
      name: '보통',
      waveHpGrowth: tuning.waveHpGrowth || 1.45,
      nukeWaves: tuning.nukeWaves || [3, 6, 9],
      xpMult: 1.0,
      req: null,
      color: '#38bdf8'
    };
    var current = byId('normal') || normalDefault;

    function get() {
      if (bus && !bus.isEnabled('difficulty')) {
        return byId('normal') || normalDefault;
      }
      return current;
    }

    function select(id) {
      var found = byId(id);
      if (!found) return get();
      current = found;
      if (bus) {
        bus.emit('difficulty:changed', { diff: current });
      }
      return get();
    }

    function getList(isUnlockedFn) {
      return DIFFS.map(function (d) {
        var open = typeof isUnlockedFn === 'function' ? Boolean(isUnlockedFn(d.id)) : !d.req;
        return Object.assign({ open: open }, d);
      });
    }

    return {
      get: get,
      select: select,
      getList: getList,
      DIFFS: DIFFS
    };
  }

  var api = {
    DIFFS: DIFFS,
    byId: byId,
    createDifficulty: createDifficulty
  };

  root.CoordDifficulty = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
