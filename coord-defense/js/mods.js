/*
 * [레고 조각] js/mods.js — 보너스 합계표 (직업·스킬이 더한 값을 한곳에서 합산)
 * 입력: add(출처, 이름, 값) / clear(출처). 출처는 조각 이름(commander·skill …)
 * 출력: get(이름) → 켜져 있는 출처들의 합(없으면 0)
 * 켜고 끄기: bus.setEnabled(출처, false) 면 그 출처의 보너스만 빠진다. 파일을 빼면 보너스가 모두 0.
 */
(function (root) {
  'use strict';

  function createMods(options) {
    var bus = options && options.bus;
    var table = {};
    return {
      add: function (source, key, value) {
        var row = table[source] || (table[source] = {});
        row[key] = (row[key] || 0) + value;
      },
      clear: function (source) { if (source) delete table[source]; else table = {}; },
      get: function (key) {
        var sum = 0;
        for (var s in table) {
          if (bus && !bus.isEnabled(s)) continue;
          sum += table[s][key] || 0;
        }
        return sum;
      }
    };
  }

  var api = { createMods: createMods };
  root.CoordMods = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
