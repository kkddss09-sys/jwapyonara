/*
 * [레고 조각] js/hero-combo.js — 캐릭터 조합 효과 (특정 2명이 판 위에 함께 있으면 시너지 발동)
 * 입력: createHeroCombo({ bus, mods }) · 이벤트 defense:stateChanged · module:toggled
 * 출력: getActive() → 활성 조합 목록, 보너스 합계표(mods, 출처 'heroCombo') 갱신, combo:changed
 * 켜고 끄기: bus.setEnabled('heroCombo', false) 또는 파일 삭제 → 조합 보너스 없이 돈다
 */
(function (root) {
  'use strict';

  var COMBOS = [
    {
      id: 'ice_thunder',
      name: '빙뢰 조합',
      heroes: ['bear', 'cat'],
      desc: '눈곰이+번개냥: 전체 피해 +12%',
      add: { dmg: 0.12 }
    },
    {
      id: 'bomb_fire',
      name: '폭풍 화력',
      heroes: ['puffer', 'dragon'],
      desc: '펑펑복어+불꽃용: 전체 피해 +15%',
      add: { dmg: 0.15 }
    },
    {
      id: 'gold_cheer',
      name: '황금 응원',
      heroes: ['pig', 'rabbit'],
      desc: '금고돼지+응원토끼: 뽑기 -3🪙 · 공속 +10%',
      add: { summonCut: 3, rate: 0.10 }
    },
    {
      id: 'star_snipe',
      name: '별빛 저격',
      heroes: ['squirrel', 'owl'],
      desc: '콩다람+저격부엉: 치명타 +10% · 사거리 +0.2',
      add: { crit: 0.10, range: 0.2 }
    }
  ];

  function createHeroCombo(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var mods = opts.mods || null;
    var active = [];
    var lastKinds = {};

    function compute(units) {
      lastKinds = {};
      for (var i = 0; i < (units || []).length; i++) {
        if (units[i].kind) lastKinds[units[i].kind] = true;
      }

      if (mods) mods.clear('heroCombo');
      active = [];

      if (bus && (!bus.isEnabled('heroCombo') || !bus.isEnabled('hero'))) {
        if (bus) bus.emit('combo:changed', { active: [] });
        return active;
      }

      for (var c = 0; c < COMBOS.length; c++) {
        var combo = COMBOS[c];
        var ok = true;
        for (var h = 0; h < combo.heroes.length; h++) {
          if (!lastKinds[combo.heroes[h]]) { ok = false; break; }
        }
        if (ok) {
          active.push(combo);
          if (mods) {
            for (var k in combo.add) {
              if (Object.prototype.hasOwnProperty.call(combo.add, k)) {
                mods.add('heroCombo', k, combo.add[k]);
              }
            }
          }
        }
      }

      if (bus) bus.emit('combo:changed', { active: active.slice() });
      return active;
    }

    function reset() {
      active = [];
      lastKinds = {};
      if (mods) mods.clear('heroCombo');
      if (bus) bus.emit('combo:changed', { active: [] });
    }

    if (bus) {
      bus.on('defense:stateChanged', function (e) {
        compute(e.payload.units || []);
      }, 'heroCombo');

      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'heroCombo' || e.payload.module === 'hero') {
          var units = [];
          for (var k in lastKinds) units.push({ kind: k });
          compute(units);
        }
      });
    }

    return {
      COMBOS: COMBOS,
      getActive: function () { return active.slice(); },
      compute: compute,
      reset: reset
    };
  }

  var api = {
    COMBOS: COMBOS,
    createHeroCombo: createHeroCombo
  };

  root.CoordHeroCombo = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
