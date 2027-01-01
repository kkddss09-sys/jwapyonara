/*
 * [레고 조각] js/hero-data.js — 캐릭터 표와 랜덤 뽑기
 * 입력: createRoller({ rng, getLevel(), mods, tuning }) · roll({ tier: 정해진 희귀도 | min: 최소 희귀도 })
 * 출력: 캐릭터 한 줄 { id, name, tier(1일반·2희귀·3전설), unlock(필요 레벨), dps·rate·range(기본값에 곱/더함), ability, power, text }
 * 켜고 끄기: bus.setEnabled('hero', false) 또는 파일 삭제 → 예전 단계 유닛(파랑포·초록쌍포·금빛거포)으로 돈다
 */
(function (root) {
  'use strict';

  var RARITY = {
    1: { name: '일반', color: '#4aa8ff' },
    2: { name: '희귀', color: '#b06bff' },
    3: { name: '전설', color: '#ffb52e' }
  };

  // dps·rate는 희귀도 기본값(tuning.unitStats)에 곱하고, range는 더한다. power는 ability마다 뜻이 다르다.
  var HEROES = [
    { id: 'bear', name: '눈곰이', tier: 1, unlock: 1, dps: 0.95, rate: 1, range: 0, color: '#9fe2ff', ability: 'slow', power: 0.35, text: '맞은 적이 1.6초 동안 느려져요' },
    { id: 'squirrel', name: '콩다람', tier: 1, unlock: 1, dps: 0.95, rate: 1.4, range: 0, color: '#ffb066', ability: 'crit', power: 0.25, text: '4발 중 1발은 3배 치명타' },
    { id: 'puffer', name: '펑펑복어', tier: 1, unlock: 1, dps: 0.85, rate: 0.75, range: 0, color: '#ffe14d', ability: 'splash', power: 0.6, text: '맞은 자리 주변까지 폭발' },
    { id: 'pig', name: '금고돼지', tier: 1, unlock: 1, dps: 0.7, rate: 1, range: 0, color: '#ff9dc0', ability: 'coin', power: 2, text: '웨이브를 넘길 때마다 코인 +2' },
    { id: 'rabbit', name: '응원토끼', tier: 2, unlock: 1, dps: 0.75, rate: 1, range: 0, color: '#ffc0dc', ability: 'aura', power: 0.35, text: '붙어 있는 친구들 공격속도 +35%' },
    { id: 'owl', name: '저격부엉', tier: 2, unlock: 1, dps: 1, rate: 0.45, range: 1.4, color: '#7fe0c8', ability: 'snipe', power: 1, text: '튼튼한 적부터 저격, 보스에게 2배' },
    { id: 'cat', name: '번개냥', tier: 2, unlock: 2, dps: 0.85, rate: 0.9, range: 0, color: '#ffe95c', ability: 'chain', power: 0.55, text: '번개가 옆의 적 2마리에게 튀어요' },
    { id: 'whale', name: '혜성고래', tier: 3, unlock: 1, dps: 0.8, rate: 0.9, range: 0, color: '#5fb4ff', ability: 'meteor', power: 2, text: '4번째 공격마다 혜성 대폭발' },
    { id: 'dragon', name: '불꽃용', tier: 3, unlock: 1, dps: 0.95, rate: 0.9, range: 0, color: '#ff7a3d', ability: 'burn', power: 0.55, text: '맞은 적과 주변이 3초 동안 불타요' },
    { id: 'turtle', name: '시간거북', tier: 3, unlock: 4, dps: 1.2, rate: 0.8, range: 0.2, color: '#8dff9a', ability: 'freeze', power: 1, text: '8초마다 모든 적을 1초 멈춰요' }
  ];

  function byId(id) {
    for (var i = 0; i < HEROES.length; i++) if (HEROES[i].id === id) return HEROES[i];
    return null;
  }

  function createRoller(options) {
    var o = options || {};
    var rng = o.rng || Math.random;
    var getLevel = o.getLevel || function () { return 99; };
    var mods = o.mods || { get: function () { return 0; } };
    var t = o.tuning || {};
    var odds = t.heroOdds || { rare: 0.17, legend: 0.03 };
    var pityMax = t.heroPity || 7;
    var dry = 0, count = 0;

    function pool(tier) {
      var lv = getLevel();
      var allOpen = Boolean(root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(o.bus));
      return HEROES.filter(function (h) { return h.tier === tier && (allOpen || h.unlock <= lv); });
    }

    // 뽑기: 확률 → 확정 규칙 순서로 희귀도를 정하고, 그 안에서 고르게 하나
    function rollTier(min) {
      var luck = Math.max(0.1, 1 + mods.get('luck'));
      var r = rng(), legend = odds.legend * luck, rare = odds.rare * luck;
      var tier = r < legend ? 3 : r < legend + rare ? 2 : 1;
      count++;
      var every = mods.get('rareEvery');
      if (tier === 1 && (dry + 1 >= pityMax || (every > 0 && count % every === 0))) tier = 2;
      dry = tier === 1 ? dry + 1 : 0;
      return Math.max(tier, min || 1);
    }

    return {
      roll: function (opts) {
        var tier = opts && opts.tier ? opts.tier : rollTier(opts && opts.min);
        var list = pool(tier);
        return list[Math.floor(rng() * list.length)] || HEROES[0];
      },
      // 희귀 이상이 확정될 때까지 남은 뽑기 수(1이면 다음 뽑기)
      untilRare: function () {
        var n = pityMax - dry, every = mods.get('rareEvery');
        return every > 0 ? Math.min(n, every - (count % every)) : n;
      },
      reset: function () { dry = 0; count = 0; }
    };
  }

  var api = { HEROES: HEROES, RARITY: RARITY, byId: byId, createRoller: createRoller };
  root.CoordHeroData = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
