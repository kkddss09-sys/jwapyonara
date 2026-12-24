// 입력: 공격 유닛, 주 대상(target), 현재 피해량(dmg), 특성 컨텍스트(ctx)
// 출력: 판 위 조건 태그(불+얼음) 충족 시 느려진 적 대상 attackerTag 유닛 피해 배율 보정
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('combo-steam', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    modifyDamage: function (unit, target, dmg, ctx) {
      var cfg = ctx.getComboConfig('combo-steam');
      if (!cfg) return dmg;
      if (!ctx.hasTagCombo(cfg.requireTags, cfg.minCount)) return dmg;
      if (ctx.getUnitTag(unit) !== cfg.attackerTag) return dmg;
      if (!ctx.isSlowed(target)) return dmg;
      var mult = typeof cfg.damageMult === 'number' ? cfg.damageMult : 1;
      return mult > 1 ? dmg * mult : dmg;
    }
  };
}));
